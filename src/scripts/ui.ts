// Non-motion UI: progress bar, active nav link, mobile menu, copy buttons.
import { lockScroll, unlockScroll } from './scroll-lock';

const root = document.documentElement;
const nav = document.querySelector<HTMLElement>('.nav')!;
const bar = document.querySelector<HTMLElement>('.progress span')!;

// Scroll progress bar + nav border, batched to one update per frame.
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = root.scrollHeight - innerHeight;
    bar.style.setProperty('--p', String(max > 0 ? scrollY / max : 0));
    nav.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link for the section currently in view.
const links = new Map(
  [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a, .nav__cta')].map((a) => [a.hash.slice(1), a]),
);
// Sliding pill in the section bar: follows the hovered link, otherwise rests on the
// active section (hidden when the active section isn't in the bar, e.g. Contact).
const barLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a')];
const hl = document.querySelector<HTMLElement>('.nav__hl')!;
let hovered: HTMLAnchorElement | null = null;
const placeHL = (a: HTMLAnchorElement | null | undefined) => {
  barLinks.forEach((l) => l.classList.toggle('is-lit', l === a));
  if (!a) return void (hl.style.opacity = '0');
  hl.style.opacity = '1';
  hl.style.transform = `translateX(${a.offsetLeft}px)`;
  hl.style.width = `${a.offsetWidth}px`;
};
const restHL = () => placeHL(hovered ?? barLinks.find((l) => l.classList.contains('is-active')));
barLinks.forEach((a) =>
  a.addEventListener('pointerenter', () => {
    hovered = a;
    placeHL(a);
  }),
);
document.querySelector('.nav__links')!.addEventListener('pointerleave', () => {
  hovered = null;
  restHL();
});
addEventListener('resize', restHL);

const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.classList.remove('is-active'));
      links.get(entry.target.id)?.classList.add('is-active');
      restHL();
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));

// Mobile menu: full-screen panel below the nav bar on small screens.
const toggle = document.querySelector<HTMLButtonElement>('.nav__toggle')!;
const setMenu = (open: boolean) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  open ? lockScroll() : unlockScroll();
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
links.forEach((a) => a.addEventListener('click', () => nav.classList.contains('is-open') && setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && nav.classList.contains('is-open') && setMenu(false));
matchMedia('(min-width: 601px)').addEventListener('change', (e) => e.matches && setMenu(false));

// Copy-to-clipboard buttons.
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.textContent = 'Copied ✓';
    } catch {
      btn.textContent = 'Press Ctrl+C';
    }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
});
