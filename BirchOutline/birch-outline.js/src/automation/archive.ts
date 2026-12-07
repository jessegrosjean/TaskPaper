import { Item } from '../item';
import type { Outline } from '../outline';

export interface ArchiveDoneOptions {
  removeExtraTags?: boolean;
  addProjectTag?: boolean;
}

// Done items outside the Archive project, as branch roots.
export function archivableDoneItems(outline: Outline): Item[] {
  return Item.getCommonAncestors(outline.evaluateItemPath('//@done except //@text = Archive://@done'));
}

// Moves done items into the top-level "Archive:" project, creating it if
// needed. Returns the archived branch roots.
export function archiveDone(outline: Outline, options: ArchiveDoneOptions = {}): Item[] {
  let archive = outline.evaluateItemPath('//@text = Archive:')[0];
  const doneItems = archivableDoneItems(outline);

  outline.groupUndoAndChanges(function() {
    if (!archive) {
      outline.root.appendChildren(archive = outline.createItem('Archive:'));
    }
    for (const each of doneItems) {
      if (options.removeExtraTags) {
        for (const eachName of each.attributeNames) {
          if ((eachName.indexOf('data-') === 0) && (eachName !== 'data-type') && (eachName !== 'data-done')) {
            each.removeAttribute(eachName);
          }
        }
      }
      if (options.addProjectTag) {
        const projects = outline.evaluateItemPath('ancestor::@type=project', each).map((eachProject: Item) => eachProject.bodyContentString).join(' / ');
        if (projects) {
          each.setAttribute('data-project', projects);
        }
      }
    }
    archive.insertChildrenBefore(doneItems, archive.firstChild);
  });

  return doneItems;
}
