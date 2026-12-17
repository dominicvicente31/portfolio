// All motion: Lenis smooth scroll + GSAP ScrollTrigger/SplitText.
// Runs only when <html> has .motion (set in Base.astro unless reduced motion is preferred).
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const root = document.documentElement;
if (root.classList.contains('motion')) init();

function init() {
  window.__motionReady = true;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Drive Lenis from GSAP's ticker so ScrollTrigger reads the same scroll position.
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  addEventListener('scroll:lock', () => lenis.stop());
  addEventListener('scroll:unlock', () => lenis.start());

  // In-page links glide via Lenis, clearing the sticky nav.
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not(.skip-link)').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = a.hash && document.querySelector<HTMLElement>(a.hash);
      if (!target) return;
      e.preventDefault();
      const go = () => lenis.scrollTo(target, { offset: -72, force: true });
      // A link inside a still-closing overlay (About panel) scrolls once the page unlocks.
      if (root.classList.contains('is-locked')) addEventListener('scroll:unlock', go, { once: true });
      else go();
      history.replaceState(null, '', a.hash);
    });
  });

  // Split text only after fonts load, so line breaks are measured correctly.
  document.fonts.ready.then(() => {
    SplitText.create('.hero__title', {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set('.hero__title', { visibility: 'visible' });
        return gsap.from(self.words, { yPercent: 110, duration: 1.1, stagger: 0.06, ease: 'expo.out' });
      },
    });
    gsap.fromTo('.hero-in', { y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'expo.out', delay: 0.35 });

    // Section headings rise line-by-line as they enter.
    gsap.utils.toArray<HTMLElement>('.section__head h2').forEach((h2) => {
      SplitText.create(h2, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          gsap.set(h2, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: h2, start: 'top 85%', once: true },
          });
        },
      });
    });

    ScrollTrigger.refresh();
  });

  // Hero drifts up and softens as you scroll away from it.
  gsap.to('.hero__title', {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // Content fades up in staggered batches. CSS transitions are paused during the
  // tween (they'd fight GSAP on transform) and restored afterwards for hover effects.
  gsap.set('.reveal', { y: 24, transition: 'none' });
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,transition',
      }),
  });

  // Section index numbers count up from 00 as their heading enters.
  gsap.utils.toArray<HTMLElement>('.section__index').forEach((el) => {
    const end = Number(el.textContent);
    const counter = { n: 0 };
    el.textContent = '00';
    gsap.to(counter, {
      n: end,
      duration: 0.8,
      ease: 'power2.out',
      snap: { n: 1 },
      onUpdate: () => (el.textContent = String(counter.n).padStart(2, '0')),
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Experience: the accent line draws down the timeline, lighting each dot it passes.
  gsap.fromTo(
    '.timeline',
    { '--draw': 0 },
    {
      '--draw': 1,
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
    },
  );
  gsap.utils.toArray<HTMLElement>('.job').forEach((job) => {
    ScrollTrigger.create({
      trigger: job,
      start: 'top 70%',
      onEnter: () => job.classList.add('is-passed'),
      onLeaveBack: () => job.classList.remove('is-passed'),
    });
  });

  // Commit-share bars fill from empty when their card comes into view.
  gsap.utils.toArray<HTMLElement>('.commits__bar i').forEach((bar) => {
    gsap.from(bar, {
      scaleX: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: bar, start: 'top 85%', once: true },
    });
  });

  // Rainforest scenes: each layer drifts at its own speed (data-depth) for parallax depth.
  gsap.utils.toArray<SVGGElement>('.rf__layer').forEach((layer) => {
    const depth = Number(layer.dataset.depth) || 0.5;
    gsap.fromTo(
      layer,
      { y: 14 * depth },
      {
        y: -14 * depth,
        ease: 'none',
        scrollTrigger: { trigger: layer.closest('.project__media'), start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  // Project cards tilt toward the pointer (mouse/trackpad only).
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach((card) => {
      gsap.set(card, { transformPerspective: 1000 });
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const lift = gsap.quickTo(card, 'y', { duration: 0.5, ease: 'power3.out' });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rx(-py * 4);
        ry(px * 4);
        lift(-4);
      });
      card.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
        lift(0);
      });
    });
  }
}
