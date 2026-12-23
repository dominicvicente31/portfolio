// "About me" panel: a full-screen <dialog> that grows out of the nav's "About me" button as a
// circle (clip-path) and collapses back into it. Without motion it just opens/closes.
import { gsap } from 'gsap';
import { lockScroll, unlockScroll } from './scroll-lock';

const trigger = document.querySelector<HTMLButtonElement>('[data-about-open]');
const panel = document.getElementById('about') as HTMLDialogElement | null;

if (trigger && panel) {
  const items = panel.querySelectorAll<HTMLElement>('[data-about-item]');
  const animate = () => document.documentElement.classList.contains('motion');
  let closing = false;

  // Circle centred on the button, with a radius big enough to reach the farthest corner.
  const circle = () => {
    const r = trigger.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    return { from: `circle(${r.width / 2}px at ${x}px ${y}px)`, to: `circle(${radius}px at ${x}px ${y}px)` };
  };

  const open = () => {
    panel.showModal();
    panel.scrollTop = 0;
    trigger.setAttribute('aria-expanded', 'true');
    lockScroll();
    // Solid green flood first; the gradient fades in once the screen is covered.
    const settle = () => panel.classList.add('is-settled');
    if (!animate()) return settle();
    const { from, to } = circle();
    gsap.fromTo(panel, { clipPath: from }, { clipPath: to, duration: 0.9, ease: 'expo.inOut', clearProps: 'clipPath', onComplete: settle });
    gsap.fromTo(
      items,
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, delay: 0.4, ease: 'power3.out', clearProps: 'transform,opacity' },
    );
  };

  const close = () => {
    if (closing || !panel.open) return;
    if (!animate()) return panel.close();
    closing = true;
    const { from, to } = circle();
    gsap.to(items, { opacity: 0, duration: 0.2 });
    gsap.fromTo(panel, { clipPath: to }, {
      clipPath: from,
      duration: 0.7,
      ease: 'expo.inOut',
      onComplete: () => panel.close(),
    });
  };

  trigger.addEventListener('click', open);
  panel.querySelectorAll('[data-about-close]').forEach((el) => el.addEventListener('click', close));
  panel.addEventListener('cancel', (e) => {
    // Esc: run the collapse animation instead of closing instantly.
    e.preventDefault();
    close();
  });
  panel.addEventListener('close', () => {
    closing = false;
    panel.classList.remove('is-settled');
    gsap.set([panel, ...items], { clearProps: 'clipPath,opacity,transform' });
    trigger.setAttribute('aria-expanded', 'false');
    unlockScroll();
    trigger.focus({ preventScroll: true });
  });
}
