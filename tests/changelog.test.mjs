import test from 'node:test';
import assert from 'node:assert/strict';
import { renderChangelogDetail, renderChangelogIndex } from '../src/pages.mjs';
import { buildSitemapRoutes, buildUpdateFeedEntries } from '../src/site-feeds.mjs';

const page = {
  metadata: { title: 'Changelog', summary: 'Release history', inProgress: '1.11.x', updatedAt: '2026-12-30' },
  bodyHtml: '<p>Upcoming features</p>',
};
const milestone = {
  collection: 'changelog',
  metadata: {
    version: '1.2.0', slug: 'ratings', title: 'Players & bots', summary: 'Three ratings',
    tags: ['milestone'], publishedAt: '2026-12-29', releasedAt: '2026-04-04', updatedAt: '2026-12-29',
  },
  bodyHtml: '<ul><li>Rating charts</li></ul>',
};

test('the changelog shows only milestones, newest version first, without links on the version headings', () => {
  const later = { ...milestone, metadata: { ...milestone.metadata, version: '1.10.0', slug: 'later', publishedAt: '2026-11-01' } };
  const bot = { ...milestone, metadata: { ...milestone.metadata, tags: ['bots'], slug: 'bot', title: 'Bot 1.2.0' } };
  const html = renderChangelogIndex([milestone, bot, later], page);
  assert.match(html, /id="v1-10-0"[\s\S]+id="v1-2-0"/);
  assert.ok(html.includes('<h2>1.2.0</h2><time datetime="2026-04-04">4 April 2026</time>'));
  assert.ok(html.includes('<h3>Players &amp; bots</h3><p>Three ratings</p><ul><li>Rating charts</li></ul>'));
  assert.doesNotMatch(html, /Jump to version|in-development|Upcoming features|Individual release notes|Bot 1\.2\.0|href="\/changelog\//);
  assert.ok(renderChangelogDetail(bot).includes('<h1>Bot 1.2.0</h1>'));
  assert.equal(buildUpdateFeedEntries([], [bot])[0].path, '/changelog/bot');
});

test('retrospectives distinguish release dates from publication dates and keep their permanent URLs', () => {
  const detail = renderChangelogDetail(milestone);
  assert.match(detail, /Released <time datetime="2026-04-04".*Published <time datetime="2026-12-29"/);
  assert.ok(detail.includes('"datePublished":"2026-12-29"'));
  const [item] = buildUpdateFeedEntries([], [milestone]);
  assert.equal(item.title, '1.2.0 — Players & bots');
  assert.equal(item.publishedAt, '2026-12-29');
  const routes = buildSitemapRoutes({ changelogEntries: [milestone], siteEntries: { changelog: page } });
  assert.deepEqual(routes.filter(({ path }) => path.startsWith('/changelog')), [
    { path: '/changelog', lastmod: '2026-12-30T00:00:00.000Z' },
    { path: '/changelog/ratings', lastmod: '2026-12-29' },
  ]);
});
