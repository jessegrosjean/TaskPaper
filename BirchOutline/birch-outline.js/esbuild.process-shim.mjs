// Minimal `process` stand-in for the JavaScriptCore bundle (the role
// webpack 1's automatic shim used to play). Only `process.env` reads exist
// in the bundled code (e.g. vendored shortid's NODE_UNIQUE_ID probe).
export const process = { env: {} };
