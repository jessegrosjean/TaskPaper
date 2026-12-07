// Minimal `process` stand-in for the JavaScriptCore bundle (the role
// webpack 1's automatic shim used to play). Only `process.env` reads exist
// in the bundled code.
export const process = { env: {} };
