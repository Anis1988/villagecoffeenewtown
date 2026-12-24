import { SHOP_ADDRESS } from '../data/shopData';
import type { ThemeMode } from '../types/shop';

const SUN_ICON =
  '<circle cx="12" cy="12" r="5"></circle>' +
  '<line x1="12" y1="1" x2="12" y2="3"></line>' +
  '<line x1="12" y1="21" x2="12" y2="23"></line>' +
  '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
  '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
  '<line x1="1" y1="12" x2="3" y2="12"></line>' +
  '<line x1="21" y1="12" x2="23" y2="12"></line>' +
  '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
  '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';

const MOON_ICON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';

export function initAnnouncementBar(): void {
  const bar = document.getElementById('announcementBar');
  const closeBtn = document.getElementById('announcementClose');
  if (!bar || !closeBtn) return;

  try {
    if (window.sessionStorage.getItem('vcs-banner-closed') === '1') {
      bar.hidden = true;
      document.documentElement.style.setProperty('--banner-h', '0px');
      return;
    }
  } catch {
    // Ignore storage restriction
  }

  const syncHeight = (): void => {
    const h = bar.hidden ? 0 : bar.offsetHeight;
    document.documentElement.style.setProperty('--banner-h', `${h}px`);
  };

  closeBtn.addEventListener('click', () => {
    bar.hidden = true;
    document.documentElement.style.setProperty('--banner-h', '0px');
    try {
      window.sessionStorage.setItem('vcs-banner-closed', '1');
    } catch {
      // Ignore storage restriction
    }
  });

  window.addEventListener('resize', syncHeight, { passive: true });
  syncHeight();
}

export function initThemeToggle(): void {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const themeSvg = document.getElementById('themeSvg');
  if (!toggleBtn || !themeSvg) return;

  const applyTheme = (theme: ThemeMode): void => {
    htmlEl.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('vcs-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
    themeSvg.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
    toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  let initial: ThemeMode = 'light';
  try {
    const saved = window.localStorage.getItem('vcs-theme');
    if (saved === 'dark' || saved === 'light') {
      initial = saved;
    }
  } catch {
    initial = 'light';
  }
  applyTheme(initial);

  toggleBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

export function initNavigationAndScrollEffects(): void {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const heroImg = document.getElementById('heroPhoto');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDock = document.getElementById('mobileDock');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = 0;

  const updateScrollVisuals = (): void => {
    rafId = 0;
    const scrollY = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / docHeight));

    if (header) {
      header.classList.toggle('scrolled', scrollY > 44);
    }

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (mobileDock) {
      mobileDock.classList.toggle('visible', scrollY > 300);
    }

    if (heroImg && !reducedMotion && scrollY < window.innerHeight * 1.15) {
      const shiftY = Math.min(54, scrollY * 0.12);
      const scale = 1.03 + Math.min(0.05, scrollY * 0.00008);
      heroImg.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }
  };

  const onScroll = (): void => {
    if (rafId === 0) {
      rafId = window.requestAnimationFrame(updateScrollVisuals);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollVisuals();

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (!id) return;
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            const matches = href === `#${id}`;
            link.classList.toggle('active', matches);
            if (matches) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 },
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  const finderBand = document.getElementById('finder');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finderBand && finePointer && !reducedMotion) {
    finderBand.addEventListener(
      'pointermove',
      (event: PointerEvent) => {
        const rect = finderBand.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        finderBand.style.setProperty('--glow-x', `${x.toFixed(1)}%`);
        finderBand.style.setProperty('--glow-y', `${y.toFixed(1)}%`);
      },
      { passive: true },
    );
  }

  if (mobileToggle && mobileDrawer && header) {
    const closeDrawer = (): void => {
      mobileDrawer.classList.remove('open');
      header.classList.remove('menu-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', open);
      header.classList.toggle('menu-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeDrawer();
        mobileToggle.focus();
      }
    });
  }
}

export function initCopyAddress(): void {
  const btn = document.getElementById('copyAddressBtn');
  const toastEl = document.getElementById('toast');
  if (!btn || !toastEl) return;

  let toastTimer: number | undefined;

  const showToast = (message: string): void => {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  };

  btn.addEventListener('click', () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      void navigator.clipboard
        .writeText(SHOP_ADDRESS)
        .then(() => showToast('Address copied to clipboard'))
        .catch(() => showToast(SHOP_ADDRESS));
    } else {
      showToast(SHOP_ADDRESS);
    }
  });
}
