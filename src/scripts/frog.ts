// A frog that lives in the background water: every so often it leaps out (with a
// splash ripple), lands on a visible card, blinks and puffs its throat, then hops to
// another card or dives back in. Clicking it makes it ribbit and hop away.
// Positioned in page coordinates so it scrolls with the card it sits on.
// Off when the visitor prefers reduced motion.
import { gsap } from 'gsap';

const frog = document.querySelector<HTMLElement>('.frog');
if (frog && !matchMedia('(prefers-reduced-motion: reduce)').matches) init(frog);

type Point = { x: number; y: number }; // page coordinates of the frog's top-left

function init(frog: HTMLElement) {
  const svg = frog.querySelector<SVGSVGElement>('.frog__svg')!;
  const ribbit = frog.querySelector<HTMLElement>('.frog__ribbit')!;
  const W = frog.offsetWidth;
  const H = frog.offsetHeight;

  const PERCHES = '.facts div, .resume__block, .project, .activity, .mail, .resume-preview__open';
  let perch: Element | null = null;
  let busy = false;
  let timer = 0;

  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  const clampX = (x: number) => Math.min(Math.max(x, 8), innerWidth - W - 8);

  // Cards fully on screen (below the nav) that are wide enough to sit on.
  const inView = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.width > 140 && r.top > 110 && r.top < innerHeight - 90;
  };
  const perches = () => [...document.querySelectorAll(PERCHES)].filter(inView);

  // A seat on the card's top edge, feet slightly overlapping the border.
  const seatOn = (el: Element): Point => {
    const r = el.getBoundingClientRect();
    return { x: clampX(r.left + 20 + Math.random() * Math.max(0, r.width - 40 - W)) + scrollX, y: r.top - H + 7 + scrollY };
  };
  // A patch of "water" beside a card.
  const waterBeside = (el: Element): Point => {
    const r = el.getBoundingClientRect();
    const left = Math.random() < 0.5;
    const x = clampX(left ? r.left - W - rand(30, 90) : r.right + rand(30, 90));
    const y = Math.min(innerHeight - H - 20, r.top + rand(40, 140));
    return { x: x + scrollX, y: y + scrollY };
  };

  const splash = (p: Point, reach: number) =>
    dispatchEvent(new CustomEvent('water:splash', { detail: { x: p.x + W / 2 - scrollX, y: p.y + H - scrollY, reach } }));

  // Squash → arc through the air (stretched, tilted toward travel) → squash → wobble.
  function jump(to: Point, { intoWater = false } = {}) {
    const from = { x: Number(gsap.getProperty(frog, 'x')), y: Number(gsap.getProperty(frog, 'y')) };
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const dur = 0.5 + Math.min(0.45, dist / 1500);
    const peak = Math.min(from.y, to.y) - Math.min(200, 60 + dist * 0.3);
    const tilt = Math.sign(to.x - from.x) * 10;

    const tl = gsap.timeline();
    tl.to(svg, { scaleX: 1.15, scaleY: 0.75, duration: 0.14, ease: 'power2.out' })
      .addLabel('air')
      .to(svg, { scaleX: 0.9, scaleY: 1.15, rotation: tilt, duration: dur / 2, ease: 'power2.out' }, 'air')
      .to(frog, { x: to.x, duration: dur, ease: 'none' }, 'air')
      .to(frog, { y: peak, duration: dur / 2, ease: 'power2.out' }, 'air')
      .to(frog, { y: to.y, duration: dur / 2, ease: 'power2.in' }, `air+=${dur / 2}`)
      .to(svg, { rotation: 0, duration: dur / 2, ease: 'power1.in' }, `air+=${dur / 2}`);

    if (intoWater) {
      tl.call(() => splash(to, 120)).to(svg, { scale: 0.2, opacity: 0, duration: 0.25, ease: 'power2.in' }, '<');
    } else {
      tl.to(svg, { scaleX: 1.12, scaleY: 0.8, duration: 0.1, ease: 'power2.out' }).to(svg, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.4)',
      });
    }
    return tl.then();
  }

  async function emerge(card: Element) {
    const start = waterBeside(card);
    gsap.set(frog, { x: start.x, y: start.y, opacity: 1 });
    gsap.set(svg, { scale: 0.3, opacity: 0, rotation: 0 });
    frog.classList.add('is-out');
    splash(start, 140);
    await gsap.to(svg, { scale: 1, opacity: 1, duration: 0.25, ease: 'back.out(2)' }).then();
    await jump(seatOn(card));
    perch = card;
  }

  async function hopTo(card: Element) {
    await jump(seatOn(card));
    perch = card;
  }

  async function dive() {
    const target = perch ? waterBeside(perch) : null;
    perch = null;
    if (target) await jump(target, { intoWater: true });
    hide();
  }

  function hide() {
    perch = null;
    frog.classList.remove('is-out');
    gsap.set(frog, { opacity: 0 });
  }

  // Idle life while perched: blink now and then, sometimes puff the throat.
  gsap
    .timeline({ repeat: -1, repeatDelay: 2.2 })
    .to('.frog__pupils', { scaleY: 0.1, duration: 0.08, transformOrigin: '50% 50%' })
    .to('.frog__pupils', { scaleY: 1, duration: 0.12 });
  gsap
    .timeline({ repeat: -1, repeatDelay: 3.4, delay: 1.3 })
    .to('.frog__throat', { opacity: 1, scale: 1.6, duration: 0.25, ease: 'sine.out', transformOrigin: '50% 50%' })
    .to('.frog__throat', { opacity: 0, scale: 1, duration: 0.35, ease: 'sine.in' });

  async function step(forceHop = false) {
    if (busy || document.hidden) return schedule();
    busy = true;
    try {
      if (!perch) {
        const card = pick(perches());
        if (card) await emerge(card);
      } else if (!inView(perch)) {
        hide(); // its card scrolled away; it slipped back into the water unseen
      } else {
        const others = perches().filter((el) => el !== perch);
        if (others.length && (forceHop || Math.random() < 0.6)) await hopTo(pick(others));
        else await dive();
      }
    } finally {
      busy = false;
      schedule();
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = window.setTimeout(step, perch ? rand(4000, 7000) : rand(7000, 13000));
  }

  frog.addEventListener('click', () => {
    gsap.fromTo(ribbit, { opacity: 0, y: 4 }, { opacity: 1, y: -6, duration: 0.25, ease: 'back.out(2)' });
    gsap.to(ribbit, { opacity: 0, duration: 0.3, delay: 0.9 });
    clearTimeout(timer);
    setTimeout(() => step(true), 350);
  });
  addEventListener('resize', () => perch && !busy && hide());

  timer = window.setTimeout(step, 4000);
}
