// Shared scroll lock for the mobile menu and lightboxes. motion.ts listens for these
// events to pause Lenis; the CSS class covers native scrolling (reduced motion).
export function lockScroll() {
  document.documentElement.classList.add('is-locked');
  window.dispatchEvent(new Event('scroll:lock'));
}

export function unlockScroll() {
  document.documentElement.classList.remove('is-locked');
  window.dispatchEvent(new Event('scroll:unlock'));
}
