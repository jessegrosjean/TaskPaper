import { Emitter, Disposable } from 'event-kit';
import { assert } from './util';

export type UndoGroupMetadata = Record<string, unknown>;

// An undoable operation: either an object with performUndoOperation (a
// Mutation) or a bare function.
export type UndoOperation =
  | { performUndoOperation(context?: unknown): void }
  | ((context?: unknown) => void);

interface UndoGroup extends Array<UndoOperation> {
  metadata?: UndoGroupMetadata;
}

export class UndoManager {
  groupingLevel: number;
  disabledLevel: number;
  isRedoing: boolean;
  isUndoing: boolean;
  undoStack: UndoGroup[];
  redoStack: UndoGroup[];
  currentGroup: UndoGroup | null;
  emitter: Emitter;

  constructor() {
    this.groupingLevel = 0;
    this.disabledLevel = 0;
    this.isRedoing = false;
    this.isUndoing = false;
    this.undoStack = [];
    this.redoStack = [];
    this.currentGroup = null;
    this.emitter = new Emitter();
    this.removeAllActions();
  }

  /*
  Section: Event Subscription
  */

  onWillUndo(callback: () => void): Disposable {
    return this.emitter.on('will-undo', callback);
  }

  onDidUndo(callback: (metadata?: UndoGroupMetadata) => void): Disposable {
    return this.emitter.on('did-undo', callback);
  }

  onWillRedo(callback: () => void): Disposable {
    return this.emitter.on('will-redo', callback);
  }

  onDidRedo(callback: (metadata?: UndoGroupMetadata) => void): Disposable {
    return this.emitter.on('did-redo', callback);
  }

  onDidOpenUndoGroup(callback: (group: UndoGroup) => void): Disposable {
    return this.emitter.on('did-open-undo-group', callback);
  }

  onDidCloseUndoGroup(callback: (group: UndoGroup | null) => void): Disposable {
    return this.emitter.on('did-close-undo-group', callback);
  }

  /*
  Section: Undo Grouping
  */

  beginUndoGrouping(metadata?: UndoGroupMetadata): void {
    this.groupingLevel++;
    if (this.groupingLevel === 1) {
      this.currentGroup = [];
      this.currentGroup.metadata = metadata || {};
      this.emitter.emit('did-open-undo-group', this.currentGroup);
    }
  }

  endUndoGrouping(): void {
    if (this.groupingLevel > 0) {
      this.groupingLevel--;
      if (this.groupingLevel === 0) {
        if (this.currentGroup!.length > 0) {

          if (this.isUndoing) {
            this.redoStack.push(this.currentGroup!);
          } else if (this.isRedoing) {
            this.undoStack.push(this.currentGroup!);
          } else {
            this.undoStack.push(this.currentGroup!);
            this.redoStack = [];
          }
        }

        this.emitter.emit('did-close-undo-group', this.currentGroup);
        this.currentGroup = null;
      }
    }
  }

  /*
  Section: Undo Registration
  */

  isUndoRegistrationEnabled(): boolean { return this.disabledLevel === 0; }

  disableUndoRegistration(): number { return this.disabledLevel++; }

  enableUndoRegistration(): number { return this.disabledLevel--; }

  registerUndoOperation(operation: UndoOperation): void {
    if (!this.isUndoRegistrationEnabled()) { return; }

    this.beginUndoGrouping();
    this.currentGroup!.unshift(operation);
    this.endUndoGrouping();
  }

  setActionName(actionName: string): void {
    this.setUndoGroupMetadata('actionName', actionName.toLocaleString());
  }

  setUndoGroupMetadata(key: string, value: unknown): void {
    const { undoStack } = this;
    const lastOrCurrentGoup = this.currentGroup || undoStack[undoStack.length - 1];
    if (lastOrCurrentGoup != null) {
      lastOrCurrentGoup.metadata![key] = value;
    }
  }

  /*
  Section: Undo / Redo
  */

  canUndo(): boolean {
    return !this.isUndoing && !this.isRedoing && (this.undoStack.length > 0);
  }

  canRedo(): boolean {
    return !this.isUndoing && !this.isRedoing && (this.redoStack.length > 0);
  }

  undo(context?: unknown): void {
    assert(this.groupingLevel === 0, 'Unclosed grouping');
    assert(this.disabledLevel === 0, 'Unclosed disable');

    if (!this.canUndo()) { return; }

    this.endUndoGrouping();

    this.emitter.emit('will-undo');
    this.isUndoing = true;
    this.beginUndoGrouping(this.getUndoGroupMetadata());

    this.undoStack.pop()!.forEach(function(each) {
      if ('performUndoOperation' in each) {
        each.performUndoOperation(context);
      } else {
        each(context);
      }
    });

    this.endUndoGrouping();
    this.isUndoing = false;
    this.emitter.emit('did-undo', this.getRedoGroupMetadata());
  }

  redo(context?: unknown): void {
    assert(this.groupingLevel === 0, 'Unclosed grouping');
    assert(this.disabledLevel === 0, 'Unclosed disable');

    if (!this.canRedo()) { return; }

    this.emitter.emit('will-redo');
    this.isRedoing = true;
    this.beginUndoGrouping(this.getRedoGroupMetadata());

    this.redoStack.pop()!.forEach(function(each) {
      if ('performUndoOperation' in each) {
        each.performUndoOperation(context);
      } else {
        each(context);
      }
    });

    this.endUndoGrouping();
    this.isRedoing = false;
    this.emitter.emit('did-redo', this.getUndoGroupMetadata());
  }

  getUndoGroupMetadata(): UndoGroupMetadata | undefined {
    return this.undoStack[this.undoStack.length - 1]?.metadata;
  }

  getRedoGroupMetadata(): UndoGroupMetadata | undefined {
    return this.redoStack[this.redoStack.length - 1]?.metadata;
  }

  removeAllActions(): void {
    assert(this.groupingLevel === 0, 'Unclosed grouping');
    assert(this.disabledLevel === 0, 'Unclosed disable');
    this.undoStack = [];
    this.redoStack = [];
  }
}
