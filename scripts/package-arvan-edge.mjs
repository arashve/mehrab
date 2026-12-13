import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const siteRoot = path.resolve('dist/arvan-static');
const outputFile = path.resolve('dist/mehrab-arvan-edge.js');

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  }));
  return nested.flat();
}

function mimeType(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case '.css': return 'text/css; charset=utf-8';
    case '.html': return 'text/html; charset=utf-8';
    case '.js': return 'text/javascript; charset=utf-8';
    case '.json': return 'application/json; charset=utf-8';
    case '.jpg':
    case '.jpeg': return 'image/jpeg';
    case '.png': return 'image/png';
    case '.svg': return 'image/svg+xml';
    case '.webp': return 'image/webp';
    case '.gif': return 'image/gif';
    case '.mp4': return 'video/mp4';
    case '.webm': return 'video/webm';
    case '.woff': return 'font/woff';
    case '.woff2': return 'font/woff2';
    case '.ico': return 'image/x-icon';
    default: return 'application/octet-stream';
  }
}

const siteStat = await stat(siteRoot).catch(() => null);
if (!siteStat?.isDirectory()) {
  throw new Error('Missing dist/arvan-static; run the Arvan static build first.');
}

const files = {};
let rawBytes = 0;
const allFiles = (await listFiles(siteRoot)).sort();
const sourceText = (await Promise.all(allFiles
  .filter((filePath) => /\.(html|js|css)$/.test(filePath))
  .map((filePath) => readFile(filePath, 'utf8')))).join('\n');
let skippedUnusedPublicFiles = 0;

for (const filePath of allFiles) {
  const relativePath = path.relative(siteRoot, filePath).split(path.sep).join('/');
  const isCopiedPublicAsset = relativePath.startsWith('assets/aistudio/')
    || relativePath.startsWith('assets/get-started/')
    || relativePath.startsWith('fonts/');
  if (isCopiedPublicAsset && !sourceText.includes(relativePath)) {
    skippedUnusedPublicFiles += 1;
    continue;
  }
  const urlPath = `/${relativePath.split('/').map(encodeURIComponent).join('/')}`;
  const contents = await readFile(filePath);
  rawBytes += contents.byteLength;
  files[urlPath] = [mimeType(filePath), contents.toString('base64')];
}

if (!files['/index.html']) throw new Error('Build output is missing index.html.');

const source = `// Self-contained Mehrab static site for Arvan Edge. No external storage or origin.
const FILES = ${JSON.stringify(files)};

addEventListener('fetch', (event) => {
  event.respondWith(serveSite(event.request));
});

function serveSite(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
  }

  const pathname = new URL(request.url).pathname;
  let file = FILES[pathname];
  if (!file && isClientRoute(pathname)) file = FILES['/index.html'];
  if (!file) return new Response('Not found', { status: 404 });

  const [contentType, encoded] = file;
  const headers = {
    'content-type': contentType,
    'x-content-type-options': 'nosniff',
    'cache-control': cachePolicy(pathname),
  };
  const bytes = decodeBase64(encoded);
  headers['accept-ranges'] = 'bytes';

  const range = request.headers.get('range');
  if (range) {
    const bounds = parseRange(range, bytes.length);
    if (!bounds) {
      headers['content-range'] = 'bytes */' + bytes.length;
      return new Response(null, { status: 416, headers });
    }
    const [start, end] = bounds;
    const chunk = bytes.slice(start, end + 1);
    headers['content-range'] = 'bytes ' + start + '-' + end + '/' + bytes.length;
    headers['content-length'] = String(chunk.length);
    return new Response(request.method === 'HEAD' ? null : chunk, { status: 206, headers });
  }

  headers['content-length'] = String(bytes.length);
  return new Response(request.method === 'HEAD' ? null : bytes, { headers });
}

function isClientRoute(pathname) {
  const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1);
  return !lastSegment.includes('.');
}

function cachePolicy(pathname) {
  if (pathname === '/' || pathname === '/index.html') return 'no-cache';
  if (/-[A-Za-z0-9_-]{8,}\\.[^/]+$/.test(pathname)) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=300';
}

function parseRange(value, length) {
  const match = /^bytes=(\\d*)-(\\d*)$/.exec(value);
  if (!match || length === 0) return null;

  let start = match[1] ? Number(match[1]) : null;
  let end = match[2] ? Number(match[2]) : null;
  if (start === null) {
    const suffixLength = end;
    if (!suffixLength) return null;
    start = Math.max(length - suffixLength, 0);
    end = length - 1;
  } else {
    end = end === null ? length - 1 : Math.min(end, length - 1);
  }

  return start <= end && start < length ? [start, end] : null;
}

function decodeBase64(encoded) {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}
`;

await writeFile(outputFile, source);
const bundleBytes = Buffer.byteLength(source);
console.log(`Embedded ${Object.keys(files).length} files (${(rawBytes / 1024 / 1024).toFixed(1)} MiB); omitted ${skippedUnusedPublicFiles} unreferenced public files; Edge JavaScript: ${(bundleBytes / 1024 / 1024).toFixed(1)} MiB.`);
