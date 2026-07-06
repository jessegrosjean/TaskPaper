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
