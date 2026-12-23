import { FOOD_PAIRINGS, getDrinkRecommendation } from '../data/shopData';
import type { FinderFood, FinderMood, FinderState, FinderStyle } from '../types/shop';

function isFinderStyle(val: string): val is FinderStyle {
  return val === 'warm' || val === 'iced' || val === 'energy';
}

function isFinderMood(val: string): val is FinderMood {
  return val === 'sweet' || val === 'classic' || val === 'tea';
}

function isFinderFood(val: string): val is FinderFood {
  return val === 'breakfast' || val === 'bakery' || val === 'lunch';
}

export function initDrinkFinder(): void {
  const resultEl = document.getElementById('finderResult');
  const noteEl = document.getElementById('finderDrinkNote');
  const titleEl = document.getElementById('finderDrinkTitle');
  const descEl = document.getElementById('finderDrinkDesc');
  const foodTitleEl = document.getElementById('finderFoodTitle');
  const foodDescEl = document.getElementById('finderFoodDesc');

  if (!resultEl || !noteEl || !titleEl || !descEl || !foodTitleEl || !foodDescEl) return;

  const state: FinderState = {
    style: 'warm',
    mood: 'sweet',
    food: 'breakfast',
  };

  let swapTimer: number | undefined;

  const render = (): void => {
    const drink = getDrinkRecommendation(state);
    const food = FOOD_PAIRINGS[state.food];

    resultEl.classList.add('updating');
    if (swapTimer !== undefined) window.clearTimeout(swapTimer);

    swapTimer = window.setTimeout(() => {
      noteEl.textContent = drink.note;
      titleEl.textContent = drink.title;
      descEl.textContent = drink.desc;
      foodTitleEl.textContent = food.title;
      foodDescEl.textContent = food.desc;
      resultEl.classList.remove('updating');
    }, 140);
  };

  document.querySelectorAll<HTMLInputElement>('input[name="finderStyle"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (isFinderStyle(input.value)) {
        state.style = input.value;
        render();
      }
    });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="finderMood"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (isFinderMood(input.value)) {
        state.mood = input.value;
        render();
      }
    });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="finderFood"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (isFinderFood(input.value)) {
        state.food = input.value;
        render();
      }
    });
  });
}
