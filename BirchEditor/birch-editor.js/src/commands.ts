import { CompositeDisposable, Disposable } from 'event-kit';
import { assert } from 'birch-outline/util';

// 'outline-editor:select-all' -> 'Outline Editor: Select All'
const humanizeCommandName = function(commandName: string): string {
  const humanize = (string: string) => string.split('-').map(word => word.toLowerCase() === 'github' ? 'GitHub' : word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const [namespace, command] = commandName.split(':');
  return command == null ? humanize(namespace) : `${humanize(namespace)}: ${humanize(command)}`;
};

// Command callbacks are invoked with the dispatch target as `this`. Handlers
// that declare a second parameter receive the completion callback directly;
// one-parameter handlers are treated as synchronous (see dispatch).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CommandCallback = (this: any, detail?: unknown, completedCallback?: (handled: boolean) => void) => unknown;

class Commands {
  commands: Map<string, CommandCallback>;

  constructor() {
    this.commands = new Map();
  }

  add(target: unknown, commandName: string | Record<string, CommandCallback>, callback?: CommandCallback, override?: boolean): Disposable {
    if (typeof commandName === 'object') {
      const commands = commandName;
      const disposable = new CompositeDisposable();
      for (const eachName in commands) {
        disposable.add(this.add(target, eachName, commands[eachName]));
      }
      return disposable;
    }

    if (override) {
      assert(this.commands.get(commandName) != null);
    } else {
      assert(!this.commands.get(commandName));
    }

    this.commands.set(commandName, callback!);
    return new Disposable(() => {
      this.commands.delete(commandName);
    });
  }

  override(target: unknown, commandName: string | Record<string, CommandCallback>, callback?: CommandCallback): Disposable {
    if (typeof commandName === 'object') {
      const commands = commandName;
      const disposable = new CompositeDisposable();
      for (const eachName in commands) {
        disposable.add(this.add(target, eachName, commands[eachName], true));
      }
      return disposable;
    }
    return this.add(target, commandName, callback, true);
  }

  hasCommand(target: unknown, commandName: string): boolean {
    return (this.commands.get(commandName) != null);
  }

  findCommands(_target: unknown): { command: string; displayName: string }[] {
    const results: { command: string; displayName: string }[] = [];
    this.commands.forEach((callback, commandName) => results.push({
      command: commandName,
      displayName: humanizeCommandName(commandName)
    }));
    results.sort((a, b) => a.displayName.localeCompare(b.displayName));
    return results;
  }

  dispatch(target: unknown, commandName: string, detail?: unknown, completedCallback?: (handled: boolean) => void): unknown {
    const callback = this.commands.get(commandName);
    if (callback) {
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
}

export { Commands };
