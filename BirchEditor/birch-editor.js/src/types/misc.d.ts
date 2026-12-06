// Minimal hand-written types for small untyped dependencies.

declare module 'string-hash' {
  function stringHash(text: string): number;
  export = stringHash;
}

declare module 'parse-color' {
  /** Result channels are absent (undefined) when the input fails to parse. */
  interface ParsedColor {
    rgb?: [number, number, number];
    rgba?: [number, number, number, number];
    hsl?: [number, number, number];
    hsla?: [number, number, number, number];
    hex?: string;
    keyword?: string;
  }
  function parseColor(colorString: string): ParsedColor;
  export = parseColor;
}

declare module 'fuzzaldrin-plus' {
  interface FilterOptions<T> {
    key?: keyof T & string;
    maxResults?: number;
  }
  export function filter<T>(candidates: T[], query: string, options?: FilterOptions<T>): T[];
  export function score(candidate: string, query: string): number;
  export function match(candidate: string, query: string): number[];
}

declare module 'simple-mock' {
  interface MockCall {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    returned: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    threw: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    context: any;
  }
  interface MockedFunction {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (...args: any[]): any;
    called: boolean;
    callCount: number;
    calls: MockCall[];
    lastCall: MockCall;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    actions: any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    returnWith(value: any): MockedFunction;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    throwWith(error: any): MockedFunction;
    callFn(fn: (...args: unknown[]) => unknown): MockedFunction;
  }
  export function mock(target: object, property: string, value?: unknown): MockedFunction;
  export function restore(): void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export function stub(fn?: (...args: any[]) => any): MockedFunction;
}
