// @ts-nocheck
import { Outline } from 'birch-outline/src/outline';
import { ItemSerializer } from 'birch-outline/src/item-serializer';

export const searches = new Outline(ItemSerializer.TaskPaperType);
export const tags = new Outline(ItemSerializer.TaskPaperType);