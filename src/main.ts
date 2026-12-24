import './styles/main.css';
import { initDrinkFinder } from './modules/finder';
import { initGalleryLightbox } from './modules/gallery';
import { initLiveHours } from './modules/hours';
import { initMenuLedger } from './modules/menu';
import {
  initAnnouncementBar,
  initCopyAddress,
  initNavigationAndScrollEffects,
  initThemeToggle,
} from './modules/motion';
import { initReviewsCarousel } from './modules/reviews';

document.documentElement.classList.add('js-enhanced');

initAnnouncementBar();
initThemeToggle();
initNavigationAndScrollEffects();
initLiveHours();
initMenuLedger();
initGalleryLightbox();
initReviewsCarousel();
initDrinkFinder();
initCopyAddress();
