import type { DietaryFilter } from '../types/shop';

const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function attachSmoothAccordion(details: HTMLDetailsElement): void {
  const summary = details.querySelector<HTMLElement>('summary');
  const content = details.querySelector<HTMLElement>('.ledger-detail-box');
  if (!summary || !content) return;

  let activeAnim: Animation | null = null;
  let isClosing = false;
  let isExpanding = false;

  summary.addEventListener('click', (event: MouseEvent) => {
    if (prefersReducedMotion()) return;
    event.preventDefault();

    details.style.overflow = 'hidden';

    if (isClosing || !details.open) {
      details.style.height = `${details.offsetHeight}px`;
      details.open = true;

      window.requestAnimationFrame(() => {
        isExpanding = true;
        const startHeight = `${details.offsetHeight}px`;
        const endHeight = `${summary.offsetHeight + content.offsetHeight}px`;

        if (activeAnim) activeAnim.cancel();
        activeAnim = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
        activeAnim.onfinish = () => {
          details.style.height = '';
          details.style.overflow = '';
          activeAnim = null;
          isExpanding = false;
          isClosing = false;
        };
        activeAnim.oncancel = () => {
          isExpanding = false;
        };
      });
    } else if (isExpanding || details.open) {
      isClosing = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;

      if (activeAnim) activeAnim.cancel();
      activeAnim = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
      activeAnim.onfinish = () => {
        details.open = false;
        details.style.height = '';
        details.style.overflow = '';
        activeAnim = null;
        isClosing = false;
        isExpanding = false;
      };
      activeAnim.oncancel = () => {
        isClosing = false;
      };
    }
  });
}

function isDietaryFilter(value: string): value is DietaryFilter {
  return value === 'all' || value === 'dairyFree' || value === 'gf';
}

export function initMenuLedger(): void {
  const tabList = document.getElementById('menuTabList');
  const tabIndicator = document.getElementById('tabIndicator');
  const searchInput = document.getElementById('menuSearch') as HTMLInputElement | null;
  const searchClearBtn = document.getElementById('searchClearBtn') as HTMLButtonElement | null;
  const countEl = document.getElementById('menuResultCount');
  const ledgerEmpty = document.getElementById('ledgerEmpty');
  const ledgerRows = Array.from(
    document.querySelectorAll<HTMLDetailsElement>('#menuLedger .ledger-row'),
  );

  if (!tabList || !tabIndicator || !ledgerEmpty) return;

  const tabs = Array.from(tabList.querySelectorAll<HTMLButtonElement>('.menu-tab'));
  const dietRadios = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[name="dietFilter"]'),
  );

  let activeCat: string = tabs[0]?.dataset.cat ?? 'Hot coffee & espresso';
  let activeDiet: DietaryFilter = 'all';
  let searchQuery = '';

  ledgerRows.forEach(attachSmoothAccordion);

  const positionIndicator = (): void => {
    const selectedTab = tabList.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!selectedTab) return;
    tabIndicator.style.width = `${selectedTab.offsetWidth}px`;
    tabIndicator.style.transform = `translateX(${selectedTab.offsetLeft}px)`;
  };

  const applyFilters = (): void => {
    const q = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    ledgerRows.forEach((row) => {
      const cat = row.dataset.cat ?? '';
      const isDairyFree = row.dataset.dairyFree === 'true';
      const isGf = row.dataset.gf === 'true';

      let show = true;
      if (!q && cat !== activeCat) show = false;
      if (activeDiet === 'dairyFree' && !isDairyFree) show = false;
      if (activeDiet === 'gf' && !isGf) show = false;
      if (q && !(row.textContent ?? '').toLowerCase().includes(q)) show = false;

      row.hidden = !show;
      if (show) {
        visibleCount += 1;
      } else {
        row.open = false;
      }
    });

    ledgerEmpty.hidden = visibleCount > 0;

    if (searchClearBtn) {
      searchClearBtn.hidden = searchQuery.length === 0;
    }

    if (countEl) {
      if (q) {
        countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'match' : 'matches'} across full menu`;
      } else {
        countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'item' : 'items'} in ${activeCat}`;
      }
    }
  };

  const selectTabByCategory = (catName: string, shouldScrollTab: boolean): void => {
    const targetTab = tabs.find((t) => t.dataset.cat === catName);
    if (!targetTab) return;
    tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
    targetTab.setAttribute('aria-selected', 'true');
    activeCat = catName;
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    positionIndicator();
    if (shouldScrollTab) {
      targetTab.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
    applyFilters();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      selectTabByCategory(tab.dataset.cat ?? activeCat, true);
    });
    tab.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const dir = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + dir + tabs.length) % tabs.length];
      if (next) {
        next.focus();
        selectTabByCategory(next.dataset.cat ?? activeCat, true);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-jump-cat]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetCat = trigger.dataset.jumpCat;
      if (targetCat) {
        selectTabByCategory(targetCat, false);
      }
    });
  });

  dietRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (isDietaryFilter(radio.value)) {
        activeDiet = radio.value;
        applyFilters();
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      applyFilters();
    });
  }

  if (searchClearBtn && searchInput) {
    searchClearBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      searchInput.focus();
      applyFilters();
    });
  }

  applyFilters();
  window.addEventListener('resize', positionIndicator, { passive: true });
  if (document.fonts && document.fonts.ready) {
    void document.fonts.ready.then(positionIndicator);
  }
  window.requestAnimationFrame(positionIndicator);
}
