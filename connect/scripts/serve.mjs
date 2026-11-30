/** Loopback-only evaluation server. Not a production/authentication server. */
import http from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repository = resolve(app, '..');
const port = Number(process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error('PORT must be an integer between 1024 and 65535.');
}
const runtime = new Set([
  'index.html',
  'presentation.html',
  'app.js',
  'hr.js',
  'attachments.js',
  'milestones.js',
  'style.css',
  'hr.css',
  'branding.css',
  'attachments.css',
  'milestones.css',
]);
const photos = new Set([
  'Bohdan.jpg',
  'Cody.jpg',
  'Darrell.jpg',
  'Darren.jpg',
  'David.jpg',
  'Francis.jpg',
  'Jerry.jpg',
  'Jim.jpeg',
  'Melanie.jpg',
  'Melany.jpg',
  'Ross.jpg',
  'Scott.jpg',
  'Val.jpg',
]);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};
// Resolve only allowlisted runtime files, never repository metadata, documents or secrets.
const assets = new Set(
  (await readdir(resolve(app, 'assets'))).filter((name) =>
    ['.png', '.jpg', '.jpeg', '.gif', '.svg'].includes(extname(name)),
  ),
);
http
  .createServer(async (request, response) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Cache-Control', 'no-store');
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (pathname === '/') {
        response.writeHead(302, { Location: '/connect/' });
        response.end();
        return;
      }
      const name = pathname === '/connect/' ? 'index.html' : pathname.slice('/connect/'.length);
      let file;
      if (pathname.startsWith('/connect/') && runtime.has(name)) file = resolve(app, name);
      else if (pathname.startsWith('/connect/assets/') && assets.has(pathname.slice(16))) {
        file = resolve(app, 'assets', pathname.slice(16));
      } else if (pathname.startsWith('/picture/') && photos.has(pathname.slice(9))) {
        file = resolve(repository, 'picture', pathname.slice(9));
      }
      if (!file || relative(repository, file).startsWith('..' + sep)) {
        response.writeHead(404);
        response.end('Not found');
        return;
      }
      const data = await readFile(file);
      response.writeHead(200, {
        'Content-Type': types[extname(file)] || 'application/octet-stream',
      });
      response.end(request.method === 'HEAD' ? undefined : data);
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Prototype only: http://127.0.0.1:${port}/connect/`);
    console.log('Local browser data only. No sign-in, shared database or message delivery.');
  });
