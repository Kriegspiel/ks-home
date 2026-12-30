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

test('membership is the same UTC date for legacy timestamps and explicit offsets', () => {
  for (const member_since of ['2026-04-03T23:09:06.731000', '2026-04-04T01:09:06+02:00']) {
    const html = renderPublicProfilePage({ profile: { member_since } });
    assert.ok(html.includes('Member since <time datetime="2026-04-03">2026-04-03</time></p>'));
  }
});

function element(localName) {
  const events = {};
  return {
    localName, events, dataset: {}, style: {}, children: [],
    append(...children) { this.children.push(...children); },
    getBoundingClientRect() { return { left: 48, top: 100, bottom: 136 }; },
    offsetWidth: 214, offsetHeight: 30,
    setAttribute(name, value) { this[name] = value; },
    removeAttribute(name) { delete this[name]; },
    remove() { this.removed = true; },
    addEventListener(name, handler) { events[name] = handler; },
  };
}

test('UTC stays visible above the local day and city, with the offset for that instant on demand', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'America/Los_Angeles';
    const stamp = element('time');
    stamp.dataset.instant = '2027-01-10T00:30:00Z';
    stamp.textContent = '2027-01-10 00:30:00 UTC';
    const chart = element('title');
    chart.dataset.instant = '2026-07-02T12:00:00Z';
    chart.textContent = '2026-07-02 12:00:00 UTC: 1476 (+5)';
    const meetup = element('p');
    meetup.textContent = 'Saturdays, 15:00 UTC';
    const document = {
      ...element('document'), body: element('body'), createElement: element,
      querySelectorAll: () => [stamp, chart], querySelector: () => meetup,
    };
    const window = { ...element('window'), innerWidth: 320, innerHeight: 300 };
    runInNewContext(code, { document, window, Intl, Date });
    assert.equal(stamp.textContent, '2027-01-10 00:30:00 UTC');
    assert.equal(stamp.children.at(-1).textContent, '2027-01-09 16:30:00 Los Angeles');
    assert.equal(stamp.tabIndex, 0);
    for (const event of ['pointerenter', 'focus', 'click']) {
      stamp.events[event]();
      const tip = document.body.children.at(-1);
      assert.equal(tip.role, 'tooltip');
      assert.equal(tip.textContent, 'America/Los_Angeles (UTC−08:00)');
      assert.equal(stamp['aria-describedby'], tip.id);
      document.events.keydown({ key: 'Escape' });
      assert.equal(tip.removed, true);
      assert.equal(stamp['aria-describedby'], undefined);
    }
    assert.equal(chart.textContent, '2026-07-02 12:00:00 UTC\n2026-07-02 05:00:00 Los Angeles\nAmerica/Los_Angeles (UTC−07:00)\n1476 (+5)');
    const next = meetup.children[0].children[1];
    assert.equal(new Date(next.dateTime).getUTCDay(), 6);
    assert.match(next.textContent, / 15:00:00 UTC$/);
    assert.match(next.children.at(-1).textContent, / Los Angeles$/);
    next.events.focus();
    window.events.scroll();
    assert.equal(document.body.children.at(-1).removed, true);
  } finally {
    if (previous) process.env.TZ = previous;
    else delete process.env.TZ;
  }
});

test('keeps the server UTC fallback when the browser cannot identify the zone', () => {
  runInNewContext(code, { Intl: { DateTimeFormat() { throw new Error(); } } });
  runInNewContext(code, { Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({}) }) } });
});

test('normalizes legacy UTC game times before sending chart points to the browser', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'America/Los_Angeles';
    const html = renderPublicProfilePage({
      profile: { member_since: '2026-10-11T02:04:35.523000' },
      games: [
        { played_at: '2026-10-11T02:47:43.802000', elo_after: 1207, elo_delta: 7 },
        { played_at: '2026-10-11T08:00:00+05:45', elo_after: 1200 },
      ],
    });
    assert.ok(html.includes('Member since <time datetime="2026-10-11">2026-10-11</time></p>'));
    assert.deepEqual([...html.matchAll(/<title data-instant="([^"]+)">([^<]+)<\/title>/g)].map(match => match.slice(1)), [
      ['2026-10-11T02:15:00.000Z', '2026-10-11 02:15:00 UTC: 1200'],
      ['2026-10-11T02:47:43.802Z', '2026-10-11 02:47:43 UTC: 1207 (+7)'],
    ]);
  } finally {
    if (previous) process.env.TZ = previous;
    else delete process.env.TZ;
  }
});
