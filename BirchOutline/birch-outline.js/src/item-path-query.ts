import { Emitter, Disposable } from 'event-kit';
import * as util from './util';
import _ from 'underscore-plus';

// Structural view of the Outline/Item surfaces the query touches (typed for
// real when outline.ts converts; kept structural to avoid importing the
// upper layer).
interface QueryableOutline {
  onDidDestroy(callback: () => void): Disposable;
  onDidEndChanges(callback: (changes: unknown[]) => void): Disposable;
  evaluateItemPath(itemPath: string, contextItem?: unknown, options?: ItemPathQueryOptions): unknown[];
}

export interface ItemPathQueryOptions {
  debounce?: number;
  [option: string]: unknown;
}

export type ItemPathQueryFunction = (
  outline: QueryableOutline,
  contextItem: unknown,
  itemPath: string,
  options: ItemPathQueryOptions | undefined
) => unknown[];

// Private: A live query.
export class ItemPathQuery {
  outline: QueryableOutline | null;
  outlineSubscription: Disposable | null = null;
  outlineDestroyedSubscription: Disposable | null;
  debouncedRun: () => void;
  emitter: Emitter;
  destroyed?: boolean;

  // Public: Read-only is query started.
  started = false;

  // Public: Read-only {Array} of matching {Item}s.
  results: unknown[] = [];

  _contextItem: unknown = null;
  _itemPath: string | null = null;
  _options: ItemPathQueryOptions | null = null;
  _queryFunction: ItemPathQueryFunction | null = null;

  constructor(outline: QueryableOutline, itemPath: string) {
    this.outline = outline;
    // NOTE: field-initialization order is deliberate — the itemPath setter
    // calls scheduleRun(), which no-ops because started is still false.
    this.itemPath = itemPath;
    this.emitter = new Emitter();
    this.debouncedRun = this.run.bind(this);
    this.outlineDestroyedSubscription = this.outline.onDidDestroy(() => this.destroy());
    this.queryFunction = (outline, contextItem, itemPath, options) => outline.evaluateItemPath(itemPath, contextItem, options);
  }

  destroy(): void {
    if (!this.destroyed) {
      this.stop();
      this.outlineDestroyedSubscription!.dispose();
      this.emitter.emit('did-destroy');
      this.outline = null;
      this.destroyed = true;
    }
  }

  /*
  Section: Configuring Queries
  */

  // Public: Read-write item path context item.
  get contextItem(): unknown {
    return this._contextItem;
  }

  set contextItem(_contextItem: unknown) {
    this._contextItem = _contextItem;
    this.scheduleRun();
  }

  // Public: Read-write Item path.
  get itemPath(): string | null {
    return this._itemPath;
  }

  set itemPath(_itemPath: string | null) {
    this._itemPath = _itemPath;
    this.scheduleRun();
  }

  // Public: Read-write item path options.
  get options(): ItemPathQueryOptions | null {
    return this._options;
  }

  set options(_options: ItemPathQueryOptions | null) {
    this._options = _options;
    if (this._options != null ? this._options.debounce : undefined) {
      this.debouncedRun = _.debounce(this.run.bind(this), this._options!.debounce);
    } else {
      this.debouncedRun = this.run.bind(this);
    }
    this.scheduleRun();
  }

  get queryFunction(): ItemPathQueryFunction | null {
    return this._queryFunction;
  }

  set queryFunction(_queryFunction: ItemPathQueryFunction | null) {
    this._queryFunction = _queryFunction;
    this.scheduleRun();
  }

  /*
  Section: Events
  */

  // Public: Invoke the given callback when the value of {::results} changes.
  //
  // - `callback` {Function} to be called when the path changes.
  //   - `results` {Array} of matches.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidChange(callback: (results: unknown[]) => void): Disposable {
    return this.emitter.on('did-change', callback);
  }

  // Public: Invoke the given callback when the query is destroyed.
  //
  // - `callback` {Function} to be called when the query is destroyed.
  //
  // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
  onDidDestroy(callback: () => void): Disposable {
    return this.emitter.on('did-destroy', callback);
  }

  /*
  Section: Running Queries
  */

  // Public: Start the query.
  start(): void {
    if (this.started) { return; }
    this.started = true;
    this.outlineSubscription = this.outline!.onDidEndChanges(changes => {
      if (changes.length > 0) {
        this.scheduleRun();
      }
    });
    this.run();
  }

  // Public: Stop the query.
  stop(): void {
    if (!this.started) { return; }
    this.started = false;
    this.outlineSubscription!.dispose();
  }

  scheduleRun(): void {
    if (this.started) {
      this.debouncedRun();
    }
  }

  run(): void {
    if (this.started) {
      const nextResults = this.queryFunction!(this.outline!, this.contextItem, this.itemPath!, this.options ?? undefined);
      if (!util.shallowArrayEqual(this.results, nextResults)) {
        this.results = nextResults;
        this.emitter.emit('did-change', this.results);
      }
    }
  }
}
