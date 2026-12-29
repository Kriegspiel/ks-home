import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { renderLeaderboardPage, renderPublicProfilePage } from '../src/pages.mjs';

const source = readFileSync('static/site-shell.js', 'utf8');
const code = source.slice(source.indexOf('// Keep the UTC fallback'));
test('renders UTC first and never moves a date-only value to another day', () => {
  const html = renderLeaderboardPage([], null, '2027-01-10T00:30:00Z');
  assert.match(html, /data-instant="2027-01-10T00:30:00.000Z">2027-01-10 00:30:00 UTC/);
  assert.match(renderPublicProfilePage({ profile: { member_since: '2027-01-10' } }), /<time datetime="2027-01-10">2027-01-10<\/time>/);
});
test('viewer sees local day, DST offset, named zone and next meetup', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'America/Los_Angeles';
    const stamp = { dataset: { instant: '2027-01-10T00:30:00Z' }, textContent: '2027-01-10 00:30:00 UTC' };
    const meetup = { textContent: 'Saturdays, 15:00 UTC' };
    const document = { querySelectorAll: () => [stamp], querySelector: () => meetup };
    runInNewContext(code, { document, Intl, Date });
    assert.equal(stamp.textContent, '2027-01-10 00:30:00 UTC · 2027-01-09 16:30:00 America/Los_Angeles (UTC−08:00)');
    assert.match(meetup.textContent, /Next on .*America\/Los_Angeles/);
    runInNewContext(code, { document, Intl: { DateTimeFormat() { throw new Error(); } } });
  } finally {
    if (previous) process.env.TZ = previous;
    else delete process.env.TZ;
  }
});
