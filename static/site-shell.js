(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  const menu = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('.site-nav');
  const header = document.querySelector('.site-header');
  const meta = document.querySelector('meta[name="theme-color"]');
  const storageKey = 'kriegspiel-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    meta?.setAttribute('content', theme === 'dark' ? '#100d0a' : '#fafcfe');
    button?.setAttribute('aria-pressed', String(theme === 'dark'));
    button?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  }

  function syncHeaderHeight() {
    root.style.setProperty('--tier-feature-sticky-top', `${Math.ceil(header?.getBoundingClientRect().height || 0)}px`);
  }

  function setMenu(open) {
    if (!menu || !nav) return;
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    nav.dataset.open = String(open);
    syncHeaderHeight();
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  button?.addEventListener('click', () => {
    const theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { window.localStorage.setItem(storageKey, theme); } catch { /* Theme still works without storage. */ }
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenu(false);
    syncHeaderHeight();
  }, { passive: true });
  syncHeaderHeight();
})();

// Keep the UTC fallback usable with scripts disabled or no identifiable viewer zone.
(() => {
  let zone;
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return; }
  if (!zone) return;
  const city = zone.split('/').at(-1).replaceAll('_', ' ');
  const clock = date => date.toISOString().slice(0, 19).replace('T', ' ');
  const pad = n => String(n).padStart(2, '0');

  let active;
  function dismiss() {
    if (!active) return;
    active.stamp.removeAttribute('aria-describedby');
    active.tip.remove();
    active = null;
  }

  function enhance(stamp, date) {
    const offset = -date.getTimezoneOffset();
    const difference = pad(Math.floor(Math.abs(offset) / 60)) + ':' + pad(Math.abs(offset) % 60);
    const detail = zone + ' (UTC' + (offset < 0 ? '−' : '+') + difference + ')';
    const local = clock(new Date(date.getTime() + offset * 60000)) + ' ' + city;
    // SVG chart points already have native tooltips. Keep the rating in its own line.
    if (stamp.localName === 'title') {
      stamp.textContent = stamp.textContent.replace(' UTC: ', ' UTC\n' + local + '\n' + detail + '\n');
      return;
    }
    const row = document.createElement('span');
    row.textContent = local;
    stamp.append(' ', row);
    stamp.tabIndex = 0;

    function show() {
      if (active?.stamp === stamp) return;
      dismiss();
      const tip = document.createElement('span');
      tip.id = 'zone-tooltip';
      tip.setAttribute('role', 'tooltip');
      tip.textContent = detail;
      document.body.append(tip);
      const rect = stamp.getBoundingClientRect();
      tip.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - tip.offsetWidth - 8)) + 'px';
      tip.style.top = (rect.bottom + tip.offsetHeight + 8 > window.innerHeight
        ? rect.top - tip.offsetHeight - 6 : rect.bottom + 6) + 'px';
      stamp.setAttribute('aria-describedby', tip.id);
      active = { stamp, tip };
    }
    for (const event of ['pointerenter', 'focus', 'click']) stamp.addEventListener(event, show);
    for (const event of ['pointerleave', 'blur']) stamp.addEventListener(event, () => {
      if (active?.stamp === stamp) dismiss();
    });
  }

  const stamps = document.querySelectorAll?.('[data-instant]') || [];
  const meetup = document.querySelector('[data-weekly-meetup]');
  const time = meetup?.textContent?.match(/Saturdays, (\d\d):(\d\d) UTC/);
  if (!stamps.length && !time) return;
  window.addEventListener('scroll', dismiss, true);
  window.addEventListener('resize', dismiss);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss(); });
  for (const stamp of stamps) {
    const date = new Date(stamp.dataset.instant);
    if (Number.isFinite(date.getTime())) enhance(stamp, date);
  }
  if (time) {
    const now = new Date();
    const next = new Date(now);
    next.setUTCDate(now.getUTCDate() + 6 - now.getUTCDay());
    next.setUTCHours(Number(time[1]), Number(time[2]), 0, 0);
    if (next < now) next.setUTCDate(next.getUTCDate() + 7);
    const stamp = document.createElement('time');
    stamp.dateTime = stamp.dataset.instant = next.toISOString();
    stamp.textContent = clock(next) + ' UTC';
    enhance(stamp, next);
    const line = document.createElement('span');
    line.className = 'next-meetup';
    line.append('Next ', stamp);
    meetup.append(line);
  }
})();
