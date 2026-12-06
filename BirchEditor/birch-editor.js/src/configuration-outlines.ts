import { Outline } from 'birch-outline/outline';
import { ItemSerializer } from 'birch-outline/item-serializer';

export const searches = new Outline(ItemSerializer.TaskPaperType);
export const tags = new Outline(ItemSerializer.TaskPaperType);