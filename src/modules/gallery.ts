export function initGalleryLightbox(): void {
  const dialog = document.getElementById('lightboxDialog') as HTMLDialogElement | null;
  const imgEl = document.getElementById('lightboxImage') as HTMLImageElement | null;
  const captionEl = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lightbox-src]'));

  if (!dialog || !imgEl || !captionEl || triggers.length === 0) return;

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.lightboxSrc;
      const alt = btn.dataset.lightboxAlt ?? 'Village Coffee Shop in Newtown, Ohio';
      const caption = btn.dataset.lightboxCaption ?? '';
      if (!src) return;

      imgEl.src = src;
      imgEl.alt = alt;
      captionEl.textContent = caption;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (event: MouseEvent) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}
