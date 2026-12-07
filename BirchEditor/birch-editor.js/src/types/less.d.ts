// Types for the parts of less's environment-free core that src/less.ts uses.

declare module 'less/lib/less/index.js' {
  interface LessRenderOutput {
    css: string;
    map?: string;
    imports: string[];
  }
  interface Less {
    options: object;
    PluginLoader: new (less: Less) => object;
    render(
      input: string,
      options: object,
      callback: (error: unknown, output: LessRenderOutput | undefined) => void
    ): void;
  }
  function createLess(environment: unknown, fileManagers: unknown[]): Less;
  export default createLess;
}

declare module 'less/lib/less/default-options.js' {
  function defaultOptions(): object;
  export default defaultOptions;
}

declare module 'less/lib/less/environment/abstract-plugin-loader.js' {
  class AbstractPluginLoader {}
  export default AbstractPluginLoader;
}
