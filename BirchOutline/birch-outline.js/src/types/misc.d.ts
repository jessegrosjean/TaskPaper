// Minimal hand-written types for small untyped dependencies.

declare module 'string-hash' {
  function stringHash(text: string): number;
  export = stringHash;
}
