import { SHOP_ADDRESS } from '../data/shopData';

export function initHeaderAndActions(): void {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDock = document.getElementById('mobileDock');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));

  let rafId = 0;

  const updateOnScroll = (): void => {
    rafId = 0;
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 48);
    }
    if (mobileDock) {
      mobileDock.classList.toggle('is-visible', y > 320);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true },
  );
  updateOnScroll();

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (!id) return;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
            if (matches) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-30% 0px -58% 0px', threshold: 0 },
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  if (mobileToggle && mobileDrawer && header) {
    const closeDrawer = (): void => {
      mobileDrawer.classList.remove('is-open');
      header.classList.remove('is-menu-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', () => {
      const next = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', next);
      header.classList.toggle('is-menu-open', next);
      mobileToggle.setAttribute('aria-expanded', String(next));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
        mobileToggle.focus();
      }
    });
  }

  const copyBtn = document.getElementById('copyAddressBtn');
  const toastEl = document.getElementById('toast');
  if (copyBtn && toastEl) {
    let timer: number | undefined;
    const showToast = (msg: string): void => {
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
    };

    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        void navigator.clipboard
          .writeText(SHOP_ADDRESS)
          .then(() => showToast('Address copied'))
          .catch(() => showToast(SHOP_ADDRESS));
      } else {
        showToast(SHOP_ADDRESS);
      }
    });
  }
}
