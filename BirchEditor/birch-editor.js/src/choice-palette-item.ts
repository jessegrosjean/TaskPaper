class ChoicePaletteItem {
  type: string;
  title: string;
  representedObject: unknown;
  parent: ChoicePaletteItem | null;
  children: ChoicePaletteItem[];
  // Set by ChoicePalette while filtering.
  titleMatchIndexes?: number[] | null;

  constructor(type: string, title: string, representedObject?: unknown) {
    this.type = type;
    this.title = title;
    this.representedObject = representedObject;
    this.parent = null;
    this.children = [];
  }

  get root(): ChoicePaletteItem {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    let each: ChoicePaletteItem = this;
    while (each.parent) {
      if (each.parent.children.indexOf(each) !== -1) {
        each = each.parent;
      } else {
        return each;
      }
    }
    return each;
  }

  get isGroup(): boolean {
    return this.type === 'group';
  }

  get isSelectable(): boolean {
    return (this.type !== 'group') && (this.type !== 'label');
  }

  appendChild(child: ChoicePaletteItem): void {
    child.parent = this;
    this.children.push(child);
  }
}

export { ChoicePaletteItem };
