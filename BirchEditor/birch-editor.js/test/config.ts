class Config {
  map: Map<string, unknown>;

  constructor() {
    this.map = new Map();
  }

  get(key: string): unknown {
    return this.map.get(key);
  }

  set(key: string, value: unknown): Map<string, unknown> {
    return this.map.set(key, value);
  }
}

export { Config };
