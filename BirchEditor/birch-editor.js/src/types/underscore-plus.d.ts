// Minimal hand-written types for underscore-plus (no published types).
// Refined member-by-member as files are converted; the index signature
// keeps unconverted call sites compiling.

declare module 'underscore-plus' {
  interface UnderscorePlus {
    isEqual(a: unknown, b: unknown): boolean;
    escapeRegExp(text: string): string;
    isString(value: unknown): value is string;
    isFunction(value: unknown): boolean;
    isArray(value: unknown): value is unknown[];
    extend<T extends object>(target: T, ...sources: object[]): T;
    clone<T>(value: T): T;
    [member: string]: any;
  }
  const _: UnderscorePlus;
  export = _;
}
