// Stub for Node.js fs module to make it work in browser environment
// PostCSS uses this to read files, but we don't need it in the browser

export function existsSync() {
  return false;
}

export function readFileSync() {
  return '';
}

export function readFile(path, options, callback) {
  if (typeof options === 'function') {
    callback = options;
  }
  if (callback) {
    callback(null, '');
  }
}

export function writeFileSync() {
  // no-op
}

export function writeFile(path, data, options, callback) {
  if (typeof options === 'function') {
    callback = options;
  }
  if (callback) {
    callback(null);
  }
}

export function mkdirSync() {
  // no-op
}

export function statSync() {
  return {
    isFile: () => false,
    isDirectory: () => false,
  };
}

