import type { DietaryFilter } from '../types/shop';

function isDietaryFilter(value: string): value is DietaryFilter {
  return value === 'all' || value === 'dairyFree' || value === 'gf';
}

export function initMenuBoard(): void {
  const tabList = document.getElementById('menuTabList');
  const searchInput = document.getElementById('menuSearch') as HTMLInputElement | null;
  const searchClearBtn = document.getElementById('searchClearBtn') as HTMLButtonElement | null;
  const countEl = document.getElementById('menuCount');
  const emptyEl = document.getElementById('menuEmpty');
  const boardEl = document.getElementById('menuBoard');
  const groups = Array.from(document.querySelectorAll<HTMLElement>('#menuBoard .menu-group'));
  const items = Array.from(document.querySelectorAll<HTMLElement>('#menuBoard .menu-entry'));

  if (!tabList || !boardEl || !emptyEl || groups.length === 0) return;

  const tabs = Array.from(tabList.querySelectorAll<HTMLButtonElement>('.board-tab'));
  const dietRadios = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[name="dietFilter"]'),
  );

  let activeCat: string = tabs[0]?.dataset.cat ?? 'Coffee & Espresso';
  let activeDiet: DietaryFilter = 'all';
  let searchQuery = '';

  const applyFilters = (): void => {
    const q = searchQuery.trim().toLowerCase();
    let totalVisible = 0;

    groups.forEach((group) => {
      const groupCat = group.dataset.cat ?? '';
      const groupItems = Array.from(group.querySelectorAll<HTMLElement>('.menu-entry'));
      let groupVisible = 0;

      groupItems.forEach((item) => {
        const isDairyFree = item.dataset.dairyFree === 'true';
        const isGf = item.dataset.gf === 'true';

        let show = true;
        if (!q && groupCat !== activeCat) show = false;
        if (activeDiet === 'dairyFree' && !isDairyFree) show = false;
        if (activeDiet === 'gf' && !isGf) show = false;
        if (q && !(item.textContent ?? '').toLowerCase().includes(q)) show = false;

        item.hidden = !show;
        if (show) {
          groupVisible += 1;
          totalVisible += 1;
        }
      });

      group.hidden = groupVisible === 0;
      const heading = group.querySelector<HTMLElement>('.menu-group-heading');
      if (heading) {
        heading.hidden = !q;
      }
    });

    emptyEl.hidden = totalVisible > 0;
    if (searchClearBtn) {
      searchClearBtn.hidden = searchQuery.length === 0;
    }

    if (countEl) {
      if (q) {
        countEl.textContent = `Showing ${totalVisible} ${totalVisible === 1 ? 'item' : 'items'} matching "${searchQuery.trim()}"`;
      } else {
        const dietNote =
          activeDiet === 'dairyFree'
            ? ' with dairy-free options'
            : activeDiet === 'gf'
              ? ' with gluten-free options'
              : '';
        countEl.textContent = `${totalVisible} ${totalVisible === 1 ? 'item' : 'items'} in ${activeCat}${dietNote}`;
      }
    }
  };

  const selectCategory = (catName: string): void => {
    const match = tabs.find((t) => t.dataset.cat === catName);
    if (!match) return;

    tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
    match.setAttribute('aria-selected', 'true');
    activeCat = catName;
    searchQuery = '';
    if (searchInput) searchInput.value = '';

    boardEl.classList.remove('is-switching');
    void boardEl.offsetWidth;
    boardEl.classList.add('is-switching');
    applyFilters();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      selectCategory(tab.dataset.cat ?? activeCat);
    });
    tab.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      if (next) {
        next.focus();
        selectCategory(next.dataset.cat ?? activeCat);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-jump-cat]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const cat = trigger.dataset.jumpCat;
      if (cat) selectCategory(cat);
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

  if (items.length > 0) {
    applyFilters();
  }
}
