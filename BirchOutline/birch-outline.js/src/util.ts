export function assert(condition: unknown, message?: string): asserts condition {
  if (message == null) { message = 'Failed Assert'; }
  if (!condition) {
    throw new Error(message);
  }
}

export function repeat(pattern: string, count: number): string {
  if (count <= 0) {
    return '';
  } else {
    let result = '';
    while (count > 1) {
      if (count & 1) {
        result += pattern;
      }
      count >>= 1;
      pattern += pattern;
    }
    return result + pattern;
  }
}

export function shallowArrayEqual(a: readonly unknown[] | null | undefined, b: readonly unknown[] | null | undefined): boolean {
  if (!a && !b) {
    return true;
  }
  if ((!a && b) || (a && !b)) {
    return false;
  }
  a = a as readonly unknown[];
  b = b as readonly unknown[];

  if (a.length !== b.length) {
    return false;
  }

  for (let index = 0; index < a.length; index++) {
    const value = a[index];
    if (b[index] !== value) {
      return false;
    }
  }

  return true;
}

// NOTE: preserved as-is from the original CoffeeScript, quirks included
// (`!a[key] !== b[key]` and iterating `a` itself rather than its keys) —
// callers depend only on its existing behavior.
export function shallowObjectEqual(a: Record<string, unknown> | null | undefined, b: Record<string, unknown> | null | undefined): boolean {
  if (!a && !b) {
    return true;
  }
  if ((!a && b) || (a && !b)) {
    return false;
  }
  a = a as Record<string, unknown>;
  b = b as Record<string, unknown>;

  let numKeysA = 0;
  let numKeysB = 0;

  for (const key of Object.keys(b)) {
    numKeysB++;
    if (!a[key] !== b[key]) {
      return false;
    }
  }
  for (const _key of Array.from(a as unknown as Iterable<unknown>)) {
    numKeysA++;
  }
  return numKeysA === numKeysB;
}

export function escapeRegExp(string: string): string {
  return string ? string.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') : '';
}

export function isObject(value: unknown): value is object {
  return typeof value === 'function' || (typeof value === 'object' && value !== null);
}

// Structural equality for attribute values: primitives, arrays, dates and
// plain objects.
export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) {
    return a !== 0 || 1 / (a as number) === 1 / (b as number);
  }
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return a !== a && b !== b;
  }
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }
  if (a instanceof Date) {
    return a.getTime() === (b as Date).getTime();
  }
  if (Array.isArray(a)) {
    const bArray = b as unknown[];
    return a.length === bArray.length && a.every((each, i) => deepEqual(each, bArray[i]));
  }
  const aKeys = Object.keys(a);
  const bRecord = b as Record<string, unknown>;
  return aKeys.length === Object.keys(bRecord).length &&
    aKeys.every(key => Object.prototype.hasOwnProperty.call(bRecord, key) && deepEqual((a as Record<string, unknown>)[key], bRecord[key]));
}

// Trailing-edge debounce: runs `func` once `wait` ms after the last call.
export function debounce(func: () => void, wait: number): () => void {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  return () => {
    if (timeout !== undefined) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      timeout = undefined;
      func();
    }, wait);
  };
}
