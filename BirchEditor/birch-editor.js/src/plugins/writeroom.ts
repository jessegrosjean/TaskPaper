import type { Disposable } from 'event-kit';
import Birch from '../birch';

const writeRoomPluginInitFunction = function(): Disposable {

  return Birch.commands.add('outline-editor', {
    'outline-editor:toggle-bold'(_e) { return this.toggleTextAttribute('b'); },
    'outline-editor:toggle-italic'(_e) { return this.toggleTextAttribute('i'); }
  }
  );
};

export = writeRoomPluginInitFunction;
