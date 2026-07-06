// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let Commands;
const { CompositeDisposable, Disposable } = require('event-kit');
const { util }  = require('birch-outline');
const _ = require('underscore-plus');
const {
  assert
} = util;

module.exports =
(Commands = class Commands {

  constructor() {
    this.commands = new Map();
  }

  add(target, commandName, callback, override) {
    let commands;
    if (typeof commandName === 'object') {
      commands = commandName;
      const disposable = new CompositeDisposable;
      for (commandName in commands) {
        callback = commands[commandName];
        disposable.add(this.add(target, commandName, callback));
      }
      return disposable;
    }

    if (override) {
      assert(this.commands.get(commandName) != null);
    } else {
      assert(!this.commands.get(commandName));
    }

    this.commands.set(commandName, callback);
    return new Disposable(() => {
      return this.commands.delete(commandName);
    });
  }

  override(target, commandName, callback) {
    if (typeof commandName === 'object') {
      const commands = commandName;
      const disposable = new CompositeDisposable;
      for (commandName in commands) {
        callback = commands[commandName];
        disposable.add(this.add(target, commandName, callback, true));
      }
      return disposable;
    }
    return this.add(target, commandName, callback, true);
  }

  hasCommand(target, commandName) {
    return (this.commands.get(commandName) != null);
  }

  findCommands(target) {
    const results = [];
    this.commands.forEach((callback, commandName) => results.push({
      command: commandName,
      displayName: _.humanizeEventName(commandName)
    }));
    results.sort((a, b) => a.displayName.localeCompare(b.displayName));
    return results;
  }

  dispatch(target, commandName, detail, completedCallback) {
    let callback;
    if (callback = this.commands.get(commandName)) {
      if (callback.length > 1) {
        return callback.call(target, detail, completedCallback);
      } else {
        callback.call(target, detail);
        return (typeof completedCallback === 'function' ? completedCallback(true) : undefined);
      }
    } else {
      return (typeof completedCallback === 'function' ? completedCallback(false) : undefined);
    }
  }
});