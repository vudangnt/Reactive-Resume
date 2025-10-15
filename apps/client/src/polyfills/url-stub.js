// Stub for Node.js url module to make it work in browser environment
// PostCSS uses this but we don't need full functionality in the browser

export function fileURLToPath(url) {
  if (typeof url === 'string') {
    // Convert file:// URL to path
    return url.replace(/^file:\/\//, '');
  }
  return url?.pathname || '';
}

export function pathToFileURL(path) {
  // Convert path to file:// URL
  if (typeof path === 'string') {
    return { href: `file://${path}` };
  }
  return { href: '' };
}

export function parse(urlString) {
  try {
    const url = new URL(urlString, 'file://');
    return {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
    };
  } catch {
    return {};
  }
}

export function format(urlObject) {
  return urlObject?.href || '';
}

export function resolve(...args) {
  return args.join('/').replace(/\/+/g, '/');
}

