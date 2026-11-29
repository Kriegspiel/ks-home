import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';

test('static server redirects subscriptions and serves PDF scans with their MIME type', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ks-home-static-'));
  fs.writeFileSync(path.join(root, 'index.html'), 'ok\n', 'utf8');
  const pdf = Buffer.from('%PDF-1.4\nsource scan fixture\n');
  fs.writeFileSync(path.join(root, 'scan.pdf'), pdf);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const port = await availablePort();
  const child = spawn(process.execPath, [
    'scripts/serve-static.mjs',
    '--root',
    root,
    '--host',
    '127.0.0.1',
    '--port',
    String(port),
  ], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  t.after(() => {
    child.kill();
  });

  await waitForServer(`http://127.0.0.1:${port}/`);

  const scanResponse = await fetch(`http://127.0.0.1:${port}/scan.pdf`);
  assert.equal(scanResponse.status, 200);
  assert.equal(scanResponse.headers.get('content-type'), 'application/pdf');
  assert.deepEqual(Buffer.from(await scanResponse.arrayBuffer()), pdf);

  for (const route of ['/subscription', '/subscription/']) {
    const response = await fetch(`http://127.0.0.1:${port}${route}`, { redirect: 'manual' });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('location'), 'https://app.kriegspiel.org/subscription');
  }
});

function availablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url) {
  let lastError = null;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw lastError ?? new Error(`Timed out waiting for ${url}`);
}
