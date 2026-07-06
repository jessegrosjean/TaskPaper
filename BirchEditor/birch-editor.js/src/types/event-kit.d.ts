// Minimal hand-written types for event-kit 2.x (no published types).
// Only the surface birch-outline/birch-editor actually use.

declare module 'event-kit' {
  export class Disposable {
    constructor(disposalAction?: () => void);
    dispose(): void;
    disposed: boolean;
    static isDisposable(object: unknown): boolean;
  }

  export class CompositeDisposable {
    constructor(...disposables: Disposable[]);
    add(...disposables: Array<Disposable | (() => void)>): void;
    remove(disposable: Disposable): void;
    dispose(): void;
    disposed: boolean;
  }

  export class Emitter {
    constructor();
    dispose(): void;
    clear(): void;
    on(eventName: string, handler: (value?: any) => void): Disposable;
    once(eventName: string, handler: (value?: any) => void): Disposable;
    preempt(eventName: string, handler: (value?: any) => void): Disposable;
    emit(eventName: string, value?: unknown): void;
    getEventNames(): string[];
  }
}
