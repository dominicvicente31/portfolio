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
  const lenis = new Lenis({ lerp: 0.1 });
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
