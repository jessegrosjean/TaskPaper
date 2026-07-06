// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
import Birch from '../birch';

const writeRoomPluginInitFunction = function() {

  return Birch.commands.add('outline-editor', {
    'outline-editor:toggle-bold'(e) { return this.toggleTextAttribute('b'); },
    'outline-editor:toggle-italic'(e) { return this.toggleTextAttribute('i'); }
  }
  );
};

export = writeRoomPluginInitFunction;
