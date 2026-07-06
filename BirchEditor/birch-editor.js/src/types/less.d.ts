// Minimal hand-written types for the less 2.7.1 internals that src/less.ts
// wires together by hand (requiring less directly drags in browser/Node
// machinery that won't run in JavaScriptCore). Only the six live requires
// are declared; the commented-out ones in less.ts stay undeclared on
// purpose — reviving one means typing it here first.

declare module 'less/lib/less/environment/environment' {
  class Environment {
    constructor(externalEnvironment?: unknown, fileManagers?: unknown[]);
  }
  export = Environment;
}

declare module 'less/lib/less/functions' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function createFunctions(environment: unknown): any;
  export = createFunctions;
}

declare module 'less/lib/less/parse-tree' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function createParseTree(SourceMapBuilder: unknown): any;
  export = createParseTree;
}

declare module 'less/lib/less/import-manager' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function createImportManager(environment: unknown): any;
  export = createImportManager;
}

declare module 'less/lib/less/render' {
  interface LessRenderOutput {
    css: string;
    map?: string;
    imports: string[];
  }
  type LessRenderFunction = (
    input: string,
    options: object,
    callback: (error: unknown, output: LessRenderOutput | undefined) => void
  ) => void;
  function createRender(environment: unknown, ParseTree: unknown, ImportManager: unknown): LessRenderFunction;
  export = createRender;
}

declare module 'less/lib/less/parse' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function createParse(environment: unknown, ParseTree: unknown, ImportManager: unknown): any;
  export = createParse;
}
