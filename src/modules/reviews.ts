export function initReviewsCarousel(): void {
  const carouselEl = document.getElementById('reviewsCarousel');
  const prevBtn = document.getElementById('reviewsPrev');
  const nextBtn = document.getElementById('reviewsNext');
  const playToggleBtn = document.getElementById('reviewsPlayToggle');
  const viewAllBtn = document.getElementById('reviewsViewAll');
  const counterEl = document.getElementById('reviewsCounter');
  const slides = Array.from(document.querySelectorAll<HTMLElement>('#reviewsCarousel .review-slide'));

  if (!carouselEl || slides.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIdx = 0;
  let isPlaying = !reducedMotion;
  let showAll = false;
  let timerId: number | undefined;

  carouselEl.classList.add('is-carousel');

  const renderSlides = (): void => {
    slides.forEach((slide, idx) => {
      const visible = showAll || idx === activeIdx;
      slide.hidden = !visible;
      slide.classList.toggle('is-active', visible);
    });
    if (counterEl) {
      counterEl.textContent = showAll
        ? `Showing all ${slides.length} reviews`
        : `${activeIdx + 1} of ${slides.length}`;
    }
  };

  const goTo = (index: number): void => {
    activeIdx = (index + slides.length) % slides.length;
    renderSlides();
  };

  const syncPlayButton = (): void => {
    if (!playToggleBtn) return;
    playToggleBtn.textContent = isPlaying ? 'Pause' : 'Play';
    playToggleBtn.setAttribute('aria-pressed', String(!isPlaying));
  };

  const stopAutoplay = (): void => {
    if (timerId !== undefined) {
      window.clearInterval(timerId);
      timerId = undefined;
    }
  };

  const startAutoplay = (): void => {
    stopAutoplay();
    if (!isPlaying || showAll) return;
    timerId = window.setInterval(() => {
      goTo(activeIdx + 1);
    }, 6000);
  };

  const setShowAll = (next: boolean): void => {
    showAll = next;
    carouselEl.classList.toggle('show-all', showAll);
    if (viewAllBtn) {
      viewAllBtn.textContent = showAll ? 'Single review view' : `Show all ${slides.length}`;
      viewAllBtn.setAttribute('aria-expanded', String(showAll));
    }
    if (showAll) stopAutoplay();
    else startAutoplay();
    renderSlides();
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (showAll) setShowAll(false);
      goTo(activeIdx - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (showAll) setShowAll(false);
      goTo(activeIdx + 1);
      startAutoplay();
    });
  }

  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      syncPlayButton();
      if (isPlaying && !showAll) startAutoplay();
      else stopAutoplay();
    });
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => setShowAll(!showAll));
  }

  carouselEl.addEventListener('mouseenter', stopAutoplay);
  carouselEl.addEventListener('mouseleave', startAutoplay);
  carouselEl.addEventListener('focusin', stopAutoplay);
  carouselEl.addEventListener('focusout', startAutoplay);

  let touchStartX = 0;
  carouselEl.addEventListener(
    'touchstart',
    (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) touchStartX = touch.clientX;
    },
    { passive: true },
  );
  carouselEl.addEventListener(
    'touchend',
    (e: TouchEvent) => {
      if (showAll) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const delta = touch.clientX - touchStartX;
      if (Math.abs(delta) > 44) {
        goTo(delta < 0 ? activeIdx + 1 : activeIdx - 1);
        startAutoplay();
      }
    },
    { passive: true },
  );

  syncPlayButton();
  renderSlides();
  startAutoplay();
}
