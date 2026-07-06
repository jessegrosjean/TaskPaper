// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * DS206: Consider reworking classes to avoid initClass
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
let Preferences;
import { Emitter, CompositeDisposable } from 'event-kit';

(Preferences = (function() {
  Preferences = class Preferences {
    static initClass() {
  
      this.nativePreferences = null;
    }

    constructor() {
      this.emitter = new Emitter;
      this.map = new Map();
    }

    onDidChange(callback) {
      return this.emitter.on("did-change", callback);
    }

    onDidChangeKey(key, callback) {
      return this.emitter.on(`did-change-${key}`, callback);
    }

    get(key) {
      if (this.nativePreferences) {
        return this.nativePreferences.getPreference(key);
      } else {
        return this.map.get(key);
      }
    }

    set(key, value) {
      if (this.nativePreferences) {
        this.nativePreferences.storePreference(key, value);
      } else {
        this.map.set(key, value);
      }
      this.emitter.emit(`did-change-${key}`);
      return this.emitter.emit("did-change");
    }
  };
  Preferences.initClass();
  return Preferences;
})());

export { Preferences };
