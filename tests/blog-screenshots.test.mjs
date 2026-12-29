import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { getContentRoot } from '../src/content-utils.mjs';

test('blog builds include only screenshots referenced by visible posts', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ks-blog-images-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, 'ks-content');
  const post = path.join(source, 'blog', '2026-01-01_demo');
  fs.mkdirSync(post, { recursive: true });
  fs.symlinkSync(path.resolve('static'), path.join(root, 'static'), 'dir');
  for (const folder of ['binary', 'rules', 'site', 'changelog']) {
    fs.symlinkSync(path.join(getContentRoot(), folder), path.join(source, folder), 'dir');
  }
  const png = fs.readFileSync(path.join(source, 'binary/logo/favicon-32x32.png'));
  for (const name of ['board.png', 'unused.png']) fs.writeFileSync(path.join(post, name), png);
  const entry = path.join(post, 'README.md');
  fs.writeFileSync(entry, [
    '---', 'title: Replay', 'slug: demo', 'draft: true', '---',
    '![White & Black "live"](./board.png)', '',
    '```', '![Code](./unused.png)', '```'
  ].join('\n'));
  const build = preview => execFileSync(process.execPath, [path.resolve('scripts/build.mjs')], {
    cwd: root,
    env: { ...process.env, KS_CONTENT_PATH: source, KS_PREVIEW_DRAFTS: String(preview), KS_API_BASE: '' },
    stdio: 'pipe'
  });
  const output = path.join(root, 'dist/blog/demo');
  build(true);
  const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  assert.ok(html.includes('href="/blog/demo/board.png"'));
  assert.ok(html.includes('src="/blog/demo/board.png"'));
  assert.ok(html.includes('alt="White &amp; Black &quot;live&quot;"'));
  assert.deepEqual(fs.readFileSync(path.join(output, 'board.png')), png);
  assert.equal(fs.existsSync(path.join(output, 'unused.png')), false);
  build(false);
  assert.equal(fs.existsSync(output), false, 'a public build must remove draft screenshots too');
});
