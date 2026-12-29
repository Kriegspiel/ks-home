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
  const local = (date) => {
    const offset = -date.getTimezoneOffset();
    const clock = new Date(date.getTime() + offset * 60000).toISOString().slice(0, 19).replace('T', ' ');
    const pad = (n) => String(n).padStart(2, '0');
    const difference = `${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
    return `${clock} ${zone} (UTC${offset < 0 ? '−' : '+'}${difference})`;
  };
  for (const stamp of document.querySelectorAll?.('[data-instant]') || []) {
    const date = new Date(stamp.dataset.instant);
    if (Number.isFinite(date.getTime())) stamp.textContent = stamp.textContent.replace(' UTC', ` UTC · ${local(date)}`);
  }
  const meetup = document.querySelector('[data-weekly-meetup]');
  const time = meetup?.textContent?.match(/Saturdays, (\d\d):(\d\d) UTC/);
  if (time) {
    const now = new Date();
    const next = new Date(now);
    next.setUTCDate(now.getUTCDate() + 6 - now.getUTCDay());
    next.setUTCHours(Number(time[1]), Number(time[2]), 0, 0);
    if (next < now) next.setUTCDate(next.getUTCDate() + 7);
    meetup.textContent += ` · Next on ${next.toISOString().slice(0, 10)} UTC · ${local(next)}`;
  }
})();
