// Progressive enhancement: the page works without JS; this adds motion and polish.
const root = document.documentElement;
const nav = document.querySelector('.nav');
const bar = document.querySelector('.progress span');

// Scroll progress bar + nav border, batched to one update per frame.
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = root.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? scrollY / max : 0);
    nav.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link for the section currently in view.
const links = new Map(
  [...document.querySelectorAll('.nav__links a')].map((a) => [a.hash.slice(1), a])
);
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach((a) => a.classList.remove('is-active'));
    links.get(entry.target.id)?.classList.add('is-active');
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));

// Copy-to-clipboard buttons.
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied ✓';
    } catch {
      btn.textContent = 'Press Ctrl+C';
    }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
});

document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

// GitHub contribution graph. GitHub's own API needs a token, so this uses a public,
// CORS-enabled proxy of the same calendar data; it refreshes on every page load.
document.querySelectorAll('[data-gh-user]').forEach(async (box) => {
  const user = box.dataset.ghUser;
  const total = box.querySelector('[data-gh-total]');
  const grid = box.querySelector('.activity__grid');
  const months = box.querySelector('.activity__months');
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
    if (!res.ok) throw new Error(res.status);
    const { contributions } = await res.json();
    if (!contributions?.length) throw new Error('empty');

    const sum = contributions.reduce((n, d) => n + d.count, 0);
    const active = contributions.filter((d) => d.count > 0).length;
    total.innerHTML = `<strong>${sum.toLocaleString()}</strong> contributions in the last year · ${active} active days`;

    const day = (iso) => new Date(`${iso}T00:00:00`);
    const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short' });

    // Pad the first column so rows line up with Sunday → Saturday, like GitHub.
    const lead = day(contributions[0].date).getDay();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<i class="is-pad"></i>');
    let lastMonth = -1;
    contributions.forEach((d, i) => {
      const week = Math.floor((i + lead) / 7);
      const date = day(d.date);
      const label = `${d.count || 'No'} contribution${d.count === 1 ? '' : 's'} on ${fmt.format(date)}`;
      cells.push(`<i data-l="${d.level}" style="--w:${week}" title="${label}"></i>`);
      // Label a month at the first week that starts in it (skip a cramped partial first week).
      if (date.getDate() <= 7 && date.getDay() === 0 && date.getMonth() !== lastMonth) {
        lastMonth = date.getMonth();
        months.insertAdjacentHTML('beforeend', `<span style="grid-column:${week + 1}">${monthFmt.format(date)}</span>`);
      }
    });
    grid.innerHTML = cells.join('');
    grid.setAttribute('aria-label', `GitHub contribution graph: ${sum} contributions in the last year`);

    // On narrow screens, start scrolled to the most recent weeks.
    const scroller = box.querySelector('.activity__scroll');
    scroller.scrollLeft = scroller.scrollWidth;
  } catch {
    total.innerHTML = `Couldn't load live activity right now. <a href="https://github.com/${user}" target="_blank" rel="noopener">View it on GitHub ↗</a>`;
    grid.remove();
    months.remove();
  }
});

// Mail form: sends via FormSubmit's AJAX endpoint to [data-to]. On failure, offers a
// prefilled mailto: link so the message is never lost.
document.querySelectorAll('[data-mail]').forEach((form) => {
  const to = form.dataset.to;
  const status = form.querySelector('.mail__status');
  const send = form.querySelector('.mail__send');
  const message = form.elements.message;
  const count = form.querySelector('[data-count]');

  const setStatus = (text, kind = '') => {
    status.className = `mail__status ${kind && `is-${kind}`}`;
    status.textContent = text;
  };

  // Live character count; Ctrl/⌘ + Enter sends.
  message.addEventListener('input', () => (count.textContent = message.value.length));
  message.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) form.requestSubmit();
  });
  form.addEventListener('input', (e) => {
    e.target.classList.remove('is-invalid');
    if (status.classList.contains('is-error')) setStatus('');
  });

  const problems = () => {
    const checks = [
      [form.elements.name, 'Please add your name.'],
      [form.elements.email, 'Please add a valid email so I can reply.'],
      [message, 'Your message needs at least 10 characters.'],
    ];
    return checks.filter(([el]) => !el.checkValidity() || !el.value.trim());
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = problems();
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    if (invalid.length) {
      invalid.forEach(([el]) => el.classList.add('is-invalid'));
      invalid[0][0].focus();
      return setStatus(invalid[0][1], 'error');
    }

    const data = Object.fromEntries(new FormData(form));
    const subject = `[Portfolio · ${data.topic}] Message from ${data.name.trim()}`;
    if (data._honey) return setStatus('Thanks! Your message is on its way.', 'ok'); // bot

    send.disabled = true;
    setStatus('Sending…');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          topic: data.topic,
          message: data.message.trim(),
          _subject: subject,
          _replyto: data.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
        signal: AbortSignal.timeout(15000),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || res.status);

      form.reset();
      count.textContent = '0';
      setStatus(`Thanks, ${data.name.trim().split(' ')[0]}! Your message is on its way. I'll reply to ${data.email.trim()}.`, 'ok');
    } catch {
      const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
      const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Couldn't send right now. ", 'error');
      const link = Object.assign(document.createElement('a'), { href, textContent: 'Open it in your email app instead →' });
      status.append(link);
    } finally {
      send.disabled = false;
    }
  });
});

// Lightboxes: [data-open="<dialog id>"] opens a native <dialog>; Esc, ✕ or a backdrop click closes it.
let lenis = null; // set by initMotion when smooth scroll is running

document.querySelectorAll('[data-open]').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.open);
  if (!dialog) return;
  const zoom = dialog.querySelector('[data-zoom]');
  const setZoom = (on) => {
    dialog.classList.toggle('is-zoomed', on);
    zoom?.setAttribute('aria-pressed', on);
    if (zoom) zoom.textContent = on ? 'Zoom out' : 'Zoom in';
  };

  trigger.addEventListener('click', () => {
    dialog.showModal();
    lenis?.stop();
  });
  dialog.addEventListener('close', () => {
    setZoom(false);
    lenis?.start();
    trigger.focus();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close(); // backdrop
  });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  zoom?.addEventListener('click', () => setZoom(!dialog.classList.contains('is-zoomed')));
  dialog.querySelector('.lightbox__body img')?.addEventListener('click', () => {
    setZoom(!dialog.classList.contains('is-zoomed'));
  });
});

// ───────── Motion: Lenis smooth scroll + GSAP ScrollTrigger ─────────
// The inline script in <head> adds .motion unless the visitor prefers reduced motion.
// If a CDN script failed to load, drop .motion so all content shows statically.
const libsLoaded = window.gsap && window.ScrollTrigger && window.SplitText && window.Lenis;
if (root.classList.contains('motion')) {
  if (libsLoaded) initMotion();
  else root.classList.remove('motion');
}

function initMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Drive Lenis from GSAP's ticker so ScrollTrigger reads the same scroll position.
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page links glide via Lenis, clearing the sticky nav.
  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = a.hash && document.querySelector(a.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
      history.replaceState(null, '', a.hash);
    });
  });

  // Split text only after fonts load, so line breaks are measured correctly.
  document.fonts.ready.then(() => {
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });

    SplitText.create('.hero__title', {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set('.hero__title', { visibility: 'visible' });
        return gsap.from(self.words, { yPercent: 110, duration: 1.1, stagger: 0.06, ease: 'expo.out' });
      },
    });
    intro.fromTo('.hero-in', { y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.35);

    // Section headings rise line-by-line as they enter.
    gsap.utils.toArray('.section__head h2').forEach((h2) => {
      SplitText.create(h2, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          gsap.set(h2, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 110, duration: 0.9, stagger: 0.08, ease: 'expo.out',
            scrollTrigger: { trigger: h2, start: 'top 85%', once: true },
          });
        },
      });
    });

    ScrollTrigger.refresh();
  });

  // Content fades up in staggered batches. CSS transitions are paused during the
  // tween (they'd fight GSAP on transform) and restored afterwards for hover effects.
  gsap.set('.reveal', { y: 24, transition: 'none' });
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, {
      opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out',
      clearProps: 'transform,transition',
    }),
  });

  // Experience: the accent line draws down the timeline, lighting each dot it passes.
  gsap.fromTo('.timeline', { '--draw': 0 }, {
    '--draw': 1,
    ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
  });
  gsap.utils.toArray('.job').forEach((job) => {
    ScrollTrigger.create({
      trigger: job,
      start: 'top 70%',
      onEnter: () => job.classList.add('is-passed'),
      onLeaveBack: () => job.classList.remove('is-passed'),
    });
  });

  // Project mockups drift slightly against the scroll for depth.
  gsap.utils.toArray('.project__media .mock').forEach((mock) => {
    gsap.fromTo(mock, { y: 30 }, {
      y: -30,
      ease: 'none',
      scrollTrigger: { trigger: mock.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}
