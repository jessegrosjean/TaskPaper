import { Emitter, Disposable } from 'event-kit';

// Swift's PreferencesWindowController installs NSUserDefaults here on the
// shared instance (setValue forProperty "nativePreferences"); until then the
// in-memory map backs get/set. (The original CoffeeScript also declared a
// static nativePreferences = null, but instance lookups never consulted it —
// dropped.)
interface NativePreferences {
  getPreference(key: string): unknown;
  storePreference(key: string, value: unknown): void;
}

class Preferences {
  nativePreferences?: NativePreferences;
  emitter: Emitter;
  map: Map<string, unknown>;

  constructor() {
    this.emitter = new Emitter();
    this.map = new Map();
  }

  onDidChange(callback: () => void): Disposable {
    return this.emitter.on("did-change", callback);
  }

  onDidChangeKey(key: string, callback: () => void): Disposable {
    return this.emitter.on(`did-change-${key}`, callback);
  }

  get(key: string): unknown {
    if (this.nativePreferences) {
      return this.nativePreferences.getPreference(key);
    } else {
      return this.map.get(key);
    }
  }

  set(key: string, value: unknown): void {
    if (this.nativePreferences) {
      this.nativePreferences.storePreference(key, value);
    } else {
      this.map.set(key, value);
    }
    this.emitter.emit(`did-change-${key}`);
    this.emitter.emit("did-change");
  }
}

export { Preferences };
