export interface ExtensionEntry<T = unknown> {
  extension: T;
  priority: number;
}

interface ExtensionList<T = unknown> extends Array<ExtensionEntry<T>> {
  needsSort?: boolean;
}

export class Extensions {
  static PRIORITY_NORMAL = 0;
  static PRIORITY_FIRST = -1;
  static PRIORITY_LAST = 1;

  extensionPointsToExtensions: Map<string, ExtensionList>;

  constructor() {
    this.extensionPointsToExtensions = new Map();
  }

  add(extensionPoint: string, extension: unknown, priority?: number | null): number {
    if (priority == null) { priority = Extensions.PRIORITY_NORMAL; }
    let extensions = this.extensionPointsToExtensions.get(extensionPoint);
    if (!extensions) {
      extensions = [];
      this.extensionPointsToExtensions.set(extensionPoint, extensions);
    }
    extensions.needsSort = true;
    return extensions.push({
      extension,
      priority,
    });
  }

  // NOTE: preserved quirk from the original CoffeeScript — this returns the
  // extension array's (uncalled) filter function, so nothing is actually
  // removed. Kept byte-equivalent; fix separately if removal is ever needed.
  remove(extensionPoint: string, _extension: unknown): unknown {
    return this.extensionPointsToExtensions.get(extensionPoint)?.filter;
  }

  processExtensions<R>(
    extensionPoint: string,
    callback: (entry: ExtensionEntry) => R | undefined,
    returnFirst?: boolean
  ): R | undefined {
    const extensions = this.extensionPointsToExtensions.get(extensionPoint);
    if (extensions) {
      if (extensions.needsSort) {
        extensions.sort((a, b) => a.priority - b.priority);
      }
      for (const each of extensions) {
        const result = callback(each);
        if ((result !== undefined) && returnFirst) {
          return result;
        }
      }
    }
    return undefined;
  }
}
