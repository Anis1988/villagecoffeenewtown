import './styles/main.css';
import { initGalleryLightbox } from './modules/gallery';
import { initLiveHours } from './modules/hours';
import { initMenuBoard } from './modules/menu';
import { initHeaderAndActions } from './modules/motion';
import { initReviewsCarousel } from './modules/reviews';

initHeaderAndActions();
initLiveHours();
initMenuBoard();
initGalleryLightbox();
initReviewsCarousel();
