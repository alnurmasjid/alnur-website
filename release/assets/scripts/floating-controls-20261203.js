// Floating controls: the giving invitation and the Ask Alnur button.
// Without this script the invitation never appears and the button simply stays where it is.

const onScroll = [];
let queued = false;
const run = () => { queued = false; for (const fn of onScroll) fn(); };
const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };

// ----- Giving invitation -----
// It waits until the visitor has scrolled past prayer times and this week's programs,
// steps aside while the page's own giving section or the footer is on screen,
// and stays closed for 7 days once someone closes it.
const nudge = document.querySelector('#giving-nudge');
if (nudge) {
  const KEY = 'alnur-giving-closed-at';
  const OLD_SESSION_KEY = 'alnur-giving-dismissed-v1';
  const QUIET_DAYS = 7;
  let closed = false;
  try {
    const at = Number(localStorage.getItem(KEY));
    closed = (at > 0 && Date.now() - at < QUIET_DAYS * 864e5) || sessionStorage.getItem(OLD_SESSION_KEY) === '1';
  } catch {}

  const readFirst = document.querySelector('.agenda-section, .ax-week') || document.querySelector('#prayer');
  const stepAsideFor = [...document.querySelectorAll('.support-section, .ax-give, .site-footer')];
  const onScreen = (el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };

  const update = () => {
    if (closed) { nudge.hidden = true; return; }
    if (nudge.contains(document.activeElement)) return;
    const hasReadOn = readFirst ? readFirst.getBoundingClientRect().bottom < innerHeight * 0.35 : scrollY > innerHeight * 1.5;
    nudge.hidden = !hasReadOn || stepAsideFor.some(onScreen);
  };

  const close = () => {
    const hadFocus = nudge.contains(document.activeElement);
    closed = true;
    nudge.hidden = true;
    try { localStorage.setItem(KEY, String(Date.now())); } catch {}
    if (hadFocus) document.querySelector('#main-content')?.focus({ preventScroll: true });
  };

  if (!closed) {
    nudge.querySelector('.giving-nudge-close')?.addEventListener('click', close);
    nudge.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); close(); }
    });
    // If keyboard focus lands on something underneath the bar, get out of its way for good.
    document.addEventListener('focusin', (event) => {
      const el = event.target;
      if (!(el instanceof HTMLElement) || nudge.hidden || nudge.contains(el)) return;
      const a = el.getBoundingClientRect(), b = nudge.getBoundingClientRect();
      if (a.bottom > b.top && a.top < b.bottom && a.right > b.left && a.left < b.right) close();
    });
    onScroll.push(update);
    update();
  }
}

// ----- Ask Alnur button -----
// On screens with free space beside the page (1380px and wider) it stays put.
// On narrower screens it would cover the page, so it hides while the visitor reads down
// and returns as soon as they scroll back up.
const launcher = document.querySelector('#ask-alnur');
if (launcher) {
  const coversPage = matchMedia('(max-width: 1379px)');
  const TOP_ZONE = 240;
  let lastY = scrollY;
  const tuck = (on) => launcher.classList.toggle('is-tucked', on);

  const update = () => {
    const y = Math.max(0, scrollY);
    const canScroll = document.documentElement.scrollHeight - innerHeight > TOP_ZONE;
    if (!coversPage.matches || !canScroll) tuck(false);
    else if (y < TOP_ZONE) tuck(true);
    else if (y > lastY + 4) tuck(true);
    else if (y < lastY - 4) tuck(false);
    lastY = y;
  };

  onScroll.push(update);
  coversPage.addEventListener('change', update);
  update();
}

if (onScroll.length) {
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
}
