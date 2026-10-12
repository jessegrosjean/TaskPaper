import './outline-methods';
import { call, describe, dispatch, register } from './registry';
import { AutomationError, ErrorCode } from './errors';
import { evaluateScript } from './outline-methods';
import { archiveDone, archivableDoneItems } from './archive';
import { itemPathCookbook } from './cookbook';

export type { AutomationContext, AutomationPreferences, MethodDefinition, MethodDescription, OutlineContext } from './registry';
export type { ItemRef, ItemSnapshot } from './items';
export type { Schema, ObjectSchema } from './schema';

// The automation API shared by App Intents, AppleScript, the CLI and MCP.
// Methods are named JSON-RPC style ("items.find") and take and return JSON.
// Hosts resolve the `document` param to an outline and call dispatch().
export const Automation = {
  register,
  describe,
  call,
  dispatch,
  evaluateScript,
  archiveDone,
  archivableDoneItems,
  itemPathCookbook,
  AutomationError,
  ErrorCode,
};
