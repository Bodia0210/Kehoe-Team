const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

test('evaluation server exposes runtime assets but denies repository/config paths and writes', async () => {
  const probe = net.createServer();
  await new Promise((resolve) => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const child = spawn(process.execPath, [path.resolve(__dirname, '../scripts/serve.mjs')], {
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error('Evaluation server did not start')), 5000);
      child.stdout.once('data', () => {
        clearTimeout(timer);
        resolve();
      });
      child.once('error', (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.once('exit', (code) => {
        clearTimeout(timer);
        reject(Error('Server exited: ' + code));
      });
    });
    const root = `http://127.0.0.1:${port}`;
    for (const [url, method, code] of [
      ['/connect/', 'GET', 200],
      ['/connect/app.js', 'GET', 200],
      ['/connect/assets/midwest-engineering-logo.svg', 'GET', 200],
      ['/picture/Bohdan.jpg', 'GET', 200],
      ['/.git/config', 'GET', 404],
      ['/connect/.env', 'GET', 404],
      ['/connect/package.json', 'GET', 404],
      ['/connect/%2e%2e/.git/config', 'GET', 404],
      ['/connect/', 'POST', 405],
    ]) {
      const response = await fetch(root + url, { method });
      assert.equal(response.status, code, method + ' ' + url);
      await response.arrayBuffer();
    }
    const head = await fetch(root + '/connect/', { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal((await head.text()).length, 0);
    assert.match(head.headers.get('content-type'), /text\/html/);
  } finally {
    const closed = new Promise((resolve) => child.once('close', resolve));
    child.kill();
    await closed;
  }
});
