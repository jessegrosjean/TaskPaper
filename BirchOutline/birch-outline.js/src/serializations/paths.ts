// @ts-nocheck
/*
 * decaffeinate suggestions:
 * DS101: Remove unnecessary use of Array.from
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
const deserializeItems = function(pathList, outline, options) {
  let filenames = pathList.split('\n');
  if (options.type === 'public.file-url') {
    filenames = filenames.map(each => each.replace('file://', ''));
  }

  const items = [];
  for (var each of Array.from(filenames)) {
    var item = outline.createItem();
    item.bodyString = decodeURI(each).trim().replace(/[ ]/g, '\\ ');
    items.push(item);
  }
  return items;
};

module.exports =
  {deserializeItems};