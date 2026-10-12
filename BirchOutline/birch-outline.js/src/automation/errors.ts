// JSON-RPC 2.0 error codes. Hosts (app IPC server, CLI, MCP) forward them
// unchanged; the -320xx range is TaskPaper's application errors.
export const ErrorCode = {
  ParseError: -32700,
  MethodNotFound: -32601,
  InvalidParams: -32602,
  InternalError: -32603,
  ItemNotFound: -32001,
  AmbiguousItem: -32002,
  InvalidQuery: -32003,
  InvalidOperation: -32004,
  ScriptError: -32005,
  Unsupported: -32006,
} as const;

export type ErrorCodeValue = typeof ErrorCode[keyof typeof ErrorCode];

export class AutomationError extends Error {
  code: ErrorCodeValue;
  data?: unknown;

  constructor(code: ErrorCodeValue, message: string, data?: unknown) {
    super(message);
    this.name = 'AutomationError';
    this.code = code;
    this.data = data;
  }

  toJSON(): { code: number; message: string; data?: unknown } {
    const json: { code: number; message: string; data?: unknown } = { code: this.code, message: this.message };
    if (this.data !== undefined) {
      json.data = this.data;
    }
    return json;
  }
}
