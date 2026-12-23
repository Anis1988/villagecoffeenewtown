import './styles/main.css';
import { initDrinkFinder } from './modules/finder';
import { initLiveHours } from './modules/hours';
import { initMenuLedger } from './modules/menu';
import {
  initCopyAddress,
  initNavigationAndScrollEffects,
  initThemeToggle,
} from './modules/motion';

document.documentElement.classList.add('js-enhanced');

initThemeToggle();
initNavigationAndScrollEffects();
initLiveHours();
initMenuLedger();
initDrinkFinder();
initCopyAddress();
