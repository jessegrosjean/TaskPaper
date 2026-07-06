// Minimal hand-written types for small untyped dependencies.

declare module 'ctph.js' {
  const ctph: {
    digest(input: string): string;
    similarity(digestA: string, digestB: string): number;
  };
  export = ctph;
}

declare module 'string-hash' {
  function stringHash(text: string): number;
  export = stringHash;
}
