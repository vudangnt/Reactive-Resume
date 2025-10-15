// Stub for source-map-js to make it work in browser environment
// PostCSS uses this for source maps, but we don't need it in the browser

export class SourceMapConsumer {
  constructor() {}
  static with() {
    return Promise.resolve(new SourceMapConsumer());
  }
  originalPositionFor() {
    return { line: null, column: null, source: null };
  }
  generatedPositionFor() {
    return { line: null, column: null };
  }
  allGeneratedPositionsFor() {
    return [];
  }
  hasContentsOfAllSources() {
    return false;
  }
  sourceContentFor() {
    return null;
  }
  eachMapping() {}
  destroy() {}
}

export class SourceMapGenerator {
  constructor() {
    this._mappings = [];
  }
  addMapping() {}
  setSourceContent() {}
  toJSON() {
    return {
      version: 3,
      sources: [],
      names: [],
      mappings: '',
      file: '',
    };
  }
  toString() {
    return JSON.stringify(this.toJSON());
  }
}

export class SourceNode {
  constructor() {}
  add() {
    return this;
  }
  prepend() {
    return this;
  }
  setSourceContent() {}
  walk() {}
  walkSourceContents() {}
  join() {
    return this;
  }
  replaceRight() {
    return this;
  }
  toString() {
    return '';
  }
  toStringWithSourceMap() {
    return {
      code: '',
      map: new SourceMapGenerator(),
    };
  }
}

