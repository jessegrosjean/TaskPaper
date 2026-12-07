import * as tagsHelper from './tags';
import type { Item } from '../../item';

const taskRegex = /^-\s/;
const projectRegex = /:$/;

export type ItemType = 'task' | 'project' | 'note';

const parseType = function(contentString: string): ItemType {
  if (contentString.match(taskRegex)) {
    return 'task';
  } else if (contentString.match(projectRegex)) {
    return 'project';
  } else {
    return 'note';
  }
};

const syncTypeAttributeToItemBody = function(item: Item, newType: string | null | undefined, oldType: string | null | undefined): void {
  // Remove old type syntax
  let trailingTagsLength;
  switch (oldType) {
    case 'project':
      trailingTagsLength = tagsHelper.parseTags(item.bodyString).trailingMatch?.[0].length ?? 0;
      item.replaceBodyRange(item.bodyString.length - (1 + trailingTagsLength), 1, '');
      break;
    case 'task':
      item.replaceBodyRange(0, 2, '');
      break;
  }

  // Add new type syntax
  switch (newType) {
    case 'project':
      trailingTagsLength = tagsHelper.parseTags(item.bodyString).trailingMatch?.[0].length ?? 0;
      item.replaceBodyRange(item.bodyString.length - trailingTagsLength, 0, ':');
      break;
    case 'task':
      item.replaceBodyRange(0, 0, '- ');
      break;
  }
};

export {
  taskRegex,
  projectRegex,
  parseType,
  syncTypeAttributeToItemBody
};
