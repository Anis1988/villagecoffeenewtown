export function initReviewsCarousel(): void {
  const carouselEl = document.getElementById('reviewsCarousel');
  const prevBtn = document.getElementById('reviewsPrev');
  const nextBtn = document.getElementById('reviewsNext');
  const playToggleBtn = document.getElementById('reviewsPlayToggle');
  const viewAllBtn = document.getElementById('reviewsViewAll');
  const dotsWrap = document.getElementById('reviewsDots');
  const slides = Array.from(document.querySelectorAll<HTMLElement>('#reviewsCarousel .review-slide'));

  if (!carouselEl || slides.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIdx = 0;
  let isPlaying = !reducedMotion;
  let showAll = false;
  let timerId: number | undefined;

  carouselEl.classList.add('is-carousel');

  const dotButtons: HTMLButtonElement[] = [];
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Show review ${idx + 1} of ${slides.length}`);
      dot.addEventListener('click', () => {
        if (showAll) setShowAll(false);
        goTo(idx);
        restartAutoplay();
      });
      dotsWrap.appendChild(dot);
      dotButtons.push(dot);
    });
  }

  const renderSlides = (): void => {
    slides.forEach((slide, idx) => {
      const active = showAll || idx === activeIdx;
      slide.classList.toggle('is-active', active);
      slide.hidden = !active;
    });
    dotButtons.forEach((dot, idx) => {
      const current = !showAll && idx === activeIdx;
      dot.classList.toggle('is-active', current);
      dot.setAttribute('aria-pressed', String(current));
    });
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
    }, 5600);
  };

  const restartAutoplay = (): void => {
    if (isPlaying && !showAll) startAutoplay();
  };

  const setShowAll = (next: boolean): void => {
    showAll = next;
    carouselEl.classList.toggle('show-all', showAll);
    if (viewAllBtn) {
      viewAllBtn.textContent = showAll ? 'Carousel view' : `Show all ${slides.length} reviews`;
      viewAllBtn.setAttribute('aria-expanded', String(showAll));
    }
    if (showAll) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
    renderSlides();
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (showAll) setShowAll(false);
      goTo(activeIdx - 1);
      restartAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (showAll) setShowAll(false);
      goTo(activeIdx + 1);
      restartAutoplay();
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
    viewAllBtn.addEventListener('click', () => {
      setShowAll(!showAll);
    });
  }

  carouselEl.addEventListener('mouseenter', stopAutoplay);
  carouselEl.addEventListener('mouseleave', restartAutoplay);
  carouselEl.addEventListener('focusin', stopAutoplay);
  carouselEl.addEventListener('focusout', restartAutoplay);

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
        restartAutoplay();
      }
    },
    { passive: true },
  );

  syncPlayButton();
  renderSlides();
  startAutoplay();
}
