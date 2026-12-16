// Lightboxes: [data-open="<dialog id>"] opens a native <dialog>; Esc, ✕ or a backdrop click closes it.
import { lockScroll, unlockScroll } from './scroll-lock';

document.querySelectorAll<HTMLElement>('[data-open]').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.open!) as HTMLDialogElement | null;
  if (!dialog) return;
  const zoom = dialog.querySelector<HTMLButtonElement>('[data-zoom]');
  const setZoom = (on: boolean) => {
    dialog.classList.toggle('is-zoomed', on);
    zoom?.setAttribute('aria-pressed', String(on));
    if (zoom) zoom.textContent = on ? 'Zoom out' : 'Zoom in';
  };
  const toggleZoom = () => setZoom(!dialog.classList.contains('is-zoomed'));

  trigger.addEventListener('click', () => {
    dialog.showModal();
    lockScroll();
  });
  dialog.addEventListener('close', () => {
    setZoom(false);
    unlockScroll();
    trigger.focus();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close(); // backdrop
  });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  zoom?.addEventListener('click', toggleZoom);
  dialog.querySelector('.lightbox__body img')?.addEventListener('click', toggleZoom);
});
