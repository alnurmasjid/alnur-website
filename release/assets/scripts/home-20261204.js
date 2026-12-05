// The homepage, December 2026.
// 1. Prayer times: read only from the masjid's live schedule (/api/prayer-times), checked the same way
//    as the older prayer board. Nothing is ever typed in by hand. If the schedule cannot be read,
//    the page says so and links to the official schedule.
// 2. This week: the regular weekly programs laid out on the next seven days.
// 3. Depth while scrolling: photos and arches move at slightly different speeds. This only runs in
//    browsers that can drive it from the scroll position off the main thread (ScrollTimeline), and
//    never for anyone who prefers reduced motion. Everywhere else the page simply stays still.

import { a as toMinutes, i as addDays, n as nowParts, o as isFresh, t as PRAYER_NAMES } from '/_astro/prayer-clock.C9qSlucZ.js';

const main = document.querySelector('main.ax-home');
const LANG = document.documentElement.lang === 'ar' ? 'ar' : document.documentElement.lang === 'es' ? 'es' : 'en';
const RTL = document.documentElement.dir === 'rtl';
const SOURCE = 'https://timing.athanplus.com/masjid/widgets/embed?theme=1&masjid_id=oxdNXPLV';

const COPY = {
  en: {
    locale: 'en-US',
    names: { Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha', Jumuah: 'Jumuah' },
    athan: 'Athan', today: 'Today', tomorrow: 'Tomorrow', todayPrefix: 'Today, ',
    until: (m) => { const h = Math.floor(m / 60), r = m % 60; return 'in ' + (h ? `${h} hr ` : '') + `${r} min`; },
    unavailable: 'Today’s times did not load.', official: 'Open the official schedule',
    quiet: 'Daily prayers', jumuah: ['Jumuah', 'Khutbah and salah'],
    programs: [
      { days: [2, 4], name: 'Dar ul Quran', time: '6 to 8 PM', href: 'darulquran/', kids: true },
      { days: [6, 0], name: 'Dar ul Quran', time: '11 AM to 2 PM', href: 'darulquran/', kids: true },
      { days: [0], name: 'Sprouts Academy', time: '10:30 AM to 3 PM', href: 'sprouts/', kids: true },
      { days: [0], name: 'Sunday Halaqa', time: 'After Maghrib', href: 'programs/' },
      { days: [5], name: 'Islam 101', time: '6 PM, open to all', href: 'new-to-islam/' },
      { days: [5], name: 'Young Muslims', time: 'Asr to Isha, high school boys', href: 'programs/' },
    ],
  },
  ar: {
    locale: 'ar-US-u-nu-latn',
    names: { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء', Jumuah: 'الجمعة' },
    athan: 'الأذان', today: 'اليوم', tomorrow: 'غداً', todayPrefix: 'اليوم، ',
    until: (m) => new Intl.RelativeTimeFormat('ar-u-nu-latn', { numeric: 'auto' }).format(m < 60 ? m : Math.round(m / 60), m < 60 ? 'minute' : 'hour'),
    unavailable: 'لم تُحمَّل مواقيت اليوم.', official: 'افتحوا الجدول الرسمي',
    quiet: 'الصلوات اليومية', jumuah: ['الجمعة', 'الخطبة والصلاة'],
    programs: [
      { days: [2, 4], name: 'دار القرآن', time: '6-8 مساءً', href: 'darulquran/', kids: true },
      { days: [6, 0], name: 'دار القرآن', time: '11 صباحاً - 2 ظهراً', href: 'darulquran/', kids: true },
      { days: [0], name: 'أكاديمية النور براعم', time: '10:30 صباحاً - 3 عصراً', href: 'sprouts/', kids: true },
      { days: [0], name: 'حلقة الأحد', time: 'بعد المغرب', href: 'programs/' },
      { days: [5], name: 'مبادئ الإسلام', time: '6 مساءً، مفتوح للجميع', href: 'new-to-islam/' },
      { days: [5], name: 'الشباب المسلم', time: 'من العصر إلى العشاء، لطلاب الثانوية', href: 'programs/' },
    ],
  },
  es: {
    locale: 'es-US',
    names: { Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha', Jumuah: 'Jumuah' },
    athan: 'Athan', today: 'Hoy', tomorrow: 'Mañana', todayPrefix: 'Hoy, ',
    until: (m) => { const h = Math.floor(m / 60), r = m % 60; return 'en ' + (h ? `${h} h ` : '') + `${r} min`; },
    unavailable: 'Los horarios de hoy no se cargaron.', official: 'Abre el horario oficial',
    quiet: 'Oraciones diarias', jumuah: ['Jumuah', 'Jutba y salah'],
    programs: [
      { days: [2, 4], name: 'Dar ul Quran', time: '6 a 8 p. m.', href: 'darulquran/', kids: true },
      { days: [6, 0], name: 'Dar ul Quran', time: '11 a. m. a 2 p. m.', href: 'darulquran/', kids: true },
      { days: [0], name: 'Alnur Sprouts Academy', time: '10:30 a. m. a 3 p. m.', href: 'sprouts/', kids: true },
      { days: [0], name: 'Halaqa del domingo', time: 'Después del Maghrib', href: 'programs/' },
      { days: [5], name: 'Islam 101', time: '6 p. m., abierto a todos', href: 'new-to-islam/' },
      { days: [5], name: 'Young Muslims', time: 'De Asr a Isha, chicos de secundaria', href: 'programs/' },
    ],
  },
}[LANG];

const HIJRI_AR = [
  [/^muharram/, 'محرم'], [/^safar/, 'صفر'], [/^rabi\w*(thani|akhir)/, 'ربيع الآخر'], [/^rabi\w*(awwal|ula)/, 'ربيع الأول'],
  [/^jumad\w*(thani|akhir)/, 'جمادى الآخرة'], [/^jumad\w*(awwal|ula)/, 'جمادى الأولى'], [/^rajab/, 'رجب'],
  [/^sha.?ban/, 'شعبان'], [/^ramad/, 'رمضان'], [/^shaw/, 'شوال'], [/^dhu\w*q/, 'ذو القعدة'], [/^dhu\w*h/, 'ذو الحجة'],
];
const hijri = (text) => {
  if (LANG !== 'ar') return text;
  const m = /^(.+?)\s+(\d{1,2}),\s*(\d{4})$/.exec(text || '');
  if (!m) return text;
  const key = m[1].toLowerCase().replace(/[^a-z]/g, '');
  const hit = HIJRI_AR.find(([re]) => re.test(key));
  return hit ? `${m[2]} ${hit[1]} ${m[3]}` : text;
};

const $ = (s, root = main) => root.querySelector(s);
const isFriday = (date) => new Date(date + 'T12:00:00Z').getUTCDay() === 5;
const clock = (t) => { const n = toMinutes(t); return new Intl.DateTimeFormat(COPY.locale, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, Math.floor(n / 60), n % 60))); };
const cap = (t) => t.charAt(0).toLocaleUpperCase(COPY.locale) + t.slice(1);
const longDay = (date) => (new Intl.DateTimeFormat(COPY.locale, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T12:00:00Z')));

// ---------- Prayer times ----------
const saff = $('[data-saff]');
const statusEl = $('[data-status]');
const dayBar = $('[data-bar]');
const nextBox = $('[data-next]');
const ARCH = '<svg viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true"><path d="M1 119V48C1 25 27 8 50 1C73 8 99 25 99 48V119Z"/></svg>';
let data = null, index = 0, loading = false, lastLoad = 0;

const valid = (d) => {
  if (d?.version !== 1 || d.source !== SOURCE || !isFresh(d) || d.days?.length !== 7) return false;
  try {
    const today = nowParts().date;
    return d.days.every((day, i) => day.date === addDays(today, i) && typeof day.hijri === 'string' && day.hijri.length < 101
      && Number.isFinite(toMinutes(day.jumuah)) && day.prayers?.length === 6
      && day.prayers.every((p, n) => p.name === PRAYER_NAMES[n] && Number.isFinite(toMinutes(p.athan))
        && (n === 1 ? p.iqamah === null : Number.isFinite(toMinutes(p.iqamah)))));
  } catch { return false; }
};

// On Fridays the midday prayer is Jumuah, at its own time.
const nextPrayer = () => {
  const now = nowParts();
  for (const day of data.days) {
    if (day.date < now.date) continue;
    for (const p of day.prayers) {
      if (!p.iqamah) continue;
      const fri = isFriday(day.date) && p.name === 'Dhuhr';
      const time = fri ? day.jumuah : p.iqamah;
      if (day.date > now.date || toMinutes(time) > now.minutes) return { date: day.date, prayer: p.name, name: COPY.names[fri ? 'Jumuah' : p.name], time };
    }
  }
  return null;
};

const arches = [];
const ensureArches = () => {
  if (arches.length) return;
  for (let i = 0; i < 6; i++) {
    const el = document.createElement('div');
    el.className = 'ax-arch';
    el.setAttribute('role', 'listitem');
    el.innerHTML = ARCH + '<span class="ax-p-name"></span><span class="ax-p-iqamah"></span><span class="ax-p-athan"></span>';
    arches.push(el);
  }
  saff.replaceChildren(...arches);
};
const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };

const showUnavailable = () => {
  data = null;
  saff.hidden = true; dayBar.hidden = true; nextBox.hidden = true;
  statusEl.hidden = false;
  statusEl.replaceChildren(COPY.unavailable + ' ');
  const a = document.createElement('a'); a.href = SOURCE; a.textContent = COPY.official; statusEl.append(a);
  motion.refresh();
};

const render = () => {
  if (!data || !isFresh(data)) return showUnavailable();
  const now = nowParts(), day = data.days[index], next = nextPrayer();
  ensureArches();
  setText($('[data-day]'), cap((day.date === now.date ? COPY.todayPrefix : '') + longDay(day.date)));
  setText($('[data-hijri]'), hijri(day.hijri));
  $('[data-prev]').disabled = index === 0;
  $('[data-next-day]').disabled = index === data.days.length - 1;
  day.prayers.forEach((p, i) => {
    const el = arches[i], fri = isFriday(day.date) && p.name === 'Dhuhr';
    el.classList.toggle('is-quiet', !p.iqamah);
    el.classList.toggle('is-next', !!next && next.date === day.date && next.prayer === p.name);
    setText(el.children[1], COPY.names[fri ? 'Jumuah' : p.name]);
    setText(el.children[2], clock(fri ? day.jumuah : (p.iqamah || p.athan)));
    setText(el.children[3], p.iqamah ? `${COPY.athan} ${clock(p.athan)}` : '');
  });
  if (next) {
    setText($('[data-next-name]'), next.name);
    setText($('[data-next-time]'), clock(next.time));
    setText($('[data-next-when]'), next.date === now.date ? COPY.until(toMinutes(next.time) - now.minutes) : COPY.tomorrow);
  }
  nextBox.hidden = !next;
  const wasHidden = saff.hidden;
  saff.hidden = false; dayBar.hidden = false; statusEl.hidden = true;
  if (wasHidden) motion.refresh();
};

const load = async () => {
  if (loading || document.hidden || Date.now() - lastLoad < 6e4) return;
  loading = true; lastLoad = Date.now();
  try {
    const res = await fetch('/api/prayer-times', { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(12e3) });
    if (!res.ok) throw new Error('Prayer source unavailable');
    const json = await res.json();
    if (!valid(json)) throw new Error('Invalid prayer data');
    const shown = data?.days[index]?.date;
    data = json;
    index = Math.max(0, data.days.findIndex((d) => d.date === shown));
    render();
  } catch { showUnavailable(); }
  finally { loading = false; }
};

$('[data-prev]').addEventListener('click', () => { if (data && index > 0) { index--; render(); } });
$('[data-next-day]').addEventListener('click', () => { if (data && index < data.days.length - 1) { index++; render(); } });
setInterval(() => {
  if (document.hidden) return;
  if (data) render();
  if (!data || Date.now() - Date.parse(data.fetchedAt) >= 3e5) load();
}, 3e4);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });

// ---------- This week ----------
const week = $('[data-week]');
const buildWeek = () => {
  const base = nowParts().date, cols = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(base, i), d = new Date(date + 'T12:00:00Z'), wd = d.getUTCDay();
    const items = COPY.programs.filter((p) => p.days.includes(wd));
    if (wd === 5) items.unshift({ name: COPY.jumuah[0], time: COPY.jumuah[1], href: '#prayer' });
    const col = document.createElement('div');
    col.className = 'ax-wday' + (items.length ? '' : ' is-quiet-day');
    const head = document.createElement('div'); head.className = 'ax-wday-head';
    const name = document.createElement('div'); name.className = 'ax-wday-name';
    name.textContent = cap(new Intl.DateTimeFormat(COPY.locale, { weekday: 'long', timeZone: 'UTC' }).format(d));
    if (i === 0) { const t = document.createElement('span'); t.className = 'ax-today'; t.textContent = COPY.today; name.append(t); }
    const dd = document.createElement('div'); dd.className = 'ax-wday-date';
    dd.textContent = new Intl.DateTimeFormat(COPY.locale, { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);
    head.append(name, dd); col.append(head);
    if (!items.length) { const q = document.createElement('p'); q.className = 'ax-wday-quiet'; q.textContent = COPY.quiet; col.append(q); }
    for (const p of items) {
      const a = document.createElement('a'); a.className = 'ax-prog' + (p.kids ? ' is-kids' : '');
      a.href = p.href.startsWith('#') ? p.href : `/${LANG}/${p.href}`;
      const b = document.createElement('b'); b.textContent = p.name;
      const s = document.createElement('span'); s.textContent = p.time;
      a.append(b, s); col.append(a);
    }
    cols.push(col);
  }
  week.replaceChildren(...cols);
  week.dataset.base = base;
};
buildWeek();
setInterval(() => { if (week.dataset.base !== nowParts().date) buildWeek(); }, 6e4);

// ---------- From Alnur: a YouTube player opens only when someone asks for it ----------
main.querySelectorAll('[data-videos] [data-video]').forEach((card) => {
  const button = card.querySelector('.ax-video-load'), slot = card.querySelector('.ax-video-slot'), link = card.querySelector('.ax-video-link');
  button.hidden = false;
  button.addEventListener('click', () => {
    if (!slot.hidden) {
      slot.replaceChildren(); slot.hidden = true; link.hidden = false;
      button.setAttribute('aria-expanded', 'false'); button.textContent = button.dataset.loadLabel;
      return;
    }
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${card.dataset.video}?playsinline=1&rel=0`;
    frame.title = card.dataset.title;
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    slot.replaceChildren(frame); slot.hidden = false; link.hidden = true;
    button.setAttribute('aria-expanded', 'true'); button.textContent = button.dataset.closeLabel;
  });
  card.querySelector('img')?.addEventListener('error', (e) => { e.target.hidden = true; });
});

// ---------- Depth while scrolling ----------
// Each effect says which element moves, over which stretch of scrolling, and how it looks at
// each point along that stretch. The browser then runs it on the compositor, tied to the scroll.
const motion = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const supported = typeof window.ScrollTimeline === 'function' && typeof Element.prototype.animate === 'function';
  const effects = [];
  let timeline = null, queued = false;

  // Layout position, ignoring any transform already applied.
  const docTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const clamp = (p) => Math.min(1, Math.max(0, p));
  const px = (n) => `${Math.round(n * 10) / 10}px`;

  const add = (el, subject, range, frame, extra = {}) => { if (el && subject) effects.push({ el, subject, range, frame, anim: null, ...extra }); };

  const define = () => {
    const vw = document.documentElement.clientWidth;
    const big = vw >= 1000;
    const k = big ? 1 : 0.55;
    const flip = RTL ? -1 : 1;
    const cover = (g) => [g.top - g.vh, g.top + g.h];

    // Welcome: the side arches come forward and turn gently toward you, the middle one settles back,
    // and every photo drifts a little inside its arch.
    // On phones the arches sit above the welcome text, so their stretch ends when the arches
    // themselves have left the screen; on wider screens it runs until the whole welcome has gone.
    const hero = big ? $('.ax-hero') : $('.ax-arcade');
    const heroRange = (g) => [0, Math.max(g.top + g.h, 1)];
    // When the arches sit above the text (phones and tablets), the text and middle arch stay put so they never overlap.
    if (big) add($('.ax-hero-copy'), hero, heroRange, (p) => ({ transform: `translate3d(0, ${px(-44 * k * p)}, 0)` }));
    add($('.ax-col-start'), hero, heroRange, (p) => ({ transform: `translate3d(0, ${px(-90 * k * p)}, 0) rotateY(${(14 * k * p * flip).toFixed(2)}deg)` }));
    add($('.ax-col-end'), hero, heroRange, (p) => ({ transform: `translate3d(0, ${px(-90 * k * p)}, 0) rotateY(${(-14 * k * p * flip).toFixed(2)}deg)` }));
    if (big) add($('.ax-col-mid'), hero, heroRange, (p) => ({ transform: `translate3d(0, ${px(36 * k * p)}, 0) scale(${(1 - 0.04 * p).toFixed(4)})` }));
    main.querySelectorAll('.ax-arcade img').forEach((img) =>
      add(img, hero, heroRange, (p) => ({ transform: `translate3d(0, ${(6 * p).toFixed(2)}%, 0) scale(1.12)` })));

    // Prayer times: each arch stands up in turn as the row comes into view.
    arches.forEach((el, i) => add(el, saff, (g) => {
      const lag = (big ? i : i % 3) * 0.035 * g.vh;
      return [g.top - g.vh + lag, g.top - g.vh * 0.42 + lag];
    }, (p) => {
      const e = ease(p);
      return { transform: `translate3d(0, ${px((1 - e) * 64)}, 0) rotateX(${((1 - e) * 42).toFixed(2)}deg)`, opacity: clamp(p * 1.8).toFixed(3) };
    }, { arriveIf: (g) => g.top < g.vh * 0.75, order: i }));

    // The woven borders slide sideways, like cloth drawn across.
    main.querySelectorAll('.ax-band').forEach((band) =>
      add(band.firstElementChild, band, cover, (p) => ({ transform: `translate3d(${px(-180 * p * flip)}, 0, 0)` })));

    // Life at Alnur: the tall photos travel a little faster than the small ones.
    const reel = $('.ax-reel');
    if (big) [...reel.children].forEach((fig, i) => {
      if (i === 0 || i === 3) add(fig, reel, cover, (p) => ({ transform: `translate3d(0, ${px(28 - 56 * p)}, 0)` }));
    });

    // Every other photo drifts inside its frame.
    main.querySelectorAll('.ax-reel .ax-drift img, .ax-paths .ax-drift img, .ax-quest .ax-drift img').forEach((img) =>
      add(img, img.parentElement, cover, (p) => ({ transform: `translate3d(0, ${(-5 + 10 * p).toFixed(2)}%, 0) scale(1.12)` })));

    // Find your place: the middle column floats slightly against the other two.
    const paths = $('.ax-paths');
    if (big) add(paths.children[1], paths, cover, (p) => ({ transform: `translate3d(0, ${px(32 - 64 * p)}, 0)` }));
  };

  // Turns an effect into keyframes along the whole page's scroll. The scroll position y maps to
  // progress (y - s) / (e - s), so what you see at the top of the page is exactly the effect's
  // state for that position, with no jump when scrolling starts.
  const keyframes = (fx, max) => {
    const g = { top: docTop(fx.subject), h: fx.subject.offsetHeight, vh: window.innerHeight };
    const [s, e] = fx.range(g);
    // Arches that are already well on screen when the page opens stand up once on arrival instead.
    if (fx.arriveIf && fx.arriveIf(g)) { fx.onArrival = true; return [{ ...fx.frame(1) }, { ...fx.frame(1) }]; }
    fx.onArrival = false;
    const span = Math.max(1, e - s);
    const progress = (y) => clamp((y - s) / span);
    const y0 = Math.min(Math.max(0, s), max), y1 = Math.min(Math.max(y0, e), max);
    const frames = [];
    const at = (y) => frames.push({ ...fx.frame(progress(y)), offset: clamp(y / max) });
    if (y0 > 0) frames.push({ ...fx.frame(progress(0)), offset: 0 });
    const steps = 10;
    for (let i = 0; i <= steps; i++) at(y0 + (y1 - y0) * i / steps);
    if (y1 < max) frames.push({ ...fx.frame(progress(max)), offset: 1 });
    // Offsets must never go backwards.
    for (let i = 1; i < frames.length; i++) if (frames[i].offset < frames[i - 1].offset) frames[i].offset = frames[i - 1].offset;
    return frames;
  };

  const apply = () => {
    queued = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    for (const fx of effects) {
      if (!fx.subject.isConnected || fx.subject.offsetParent === null) { fx.anim?.cancel(); fx.anim = null; continue; }
      const frames = keyframes(fx, max);
      if (fx.anim) fx.anim.effect.setKeyframes(frames);
      else {
        fx.anim = fx.el.animate(frames, { timeline, fill: 'both', easing: 'linear' });
        fx.el.classList.add('ax-moving');
      }
      if (fx.onArrival && !fx.el.dataset.arrived && window.scrollY < 2) {
        fx.el.dataset.arrived = '1';
        const from = fx.frame(0);
        fx.el.animate([{ transform: from.transform, opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 900, delay: 120 + (fx.order || 0) * 70, easing: 'cubic-bezier(.2, .75, .2, 1)', fill: 'backwards' });
      }
    }
  };

  const stop = () => {
    for (const fx of effects) { fx.anim?.cancel(); fx.el.classList.remove('ax-moving'); }
    effects.length = 0;
  };

  const start = () => {
    stop();
    if (!supported || calm.matches) return;
    timeline = timeline || new ScrollTimeline({ source: document.documentElement, axis: 'block' });
    define();
    apply();
  };

  const refresh = () => {
    if (!supported || calm.matches) return;
    if (!queued) { queued = true; requestAnimationFrame(start); }
  };

  calm.addEventListener?.('change', start);
  let lastWidth = document.documentElement.clientWidth;
  new ResizeObserver(() => {
    // The page grows as photos and fonts arrive; keep every stretch matched to where things really are.
    if (!supported || calm.matches) return;
    const w = document.documentElement.clientWidth;
    if (w !== lastWidth) { lastWidth = w; refresh(); }
    else if (!queued) { queued = true; requestAnimationFrame(apply); }
  }).observe(main);

  return { start, refresh };
})();

motion.start();
load();
