import { debounce } from './helpers.js';

const filtersBlock = document.querySelector('.img-filters');
const filterButtons = document.querySelectorAll('.img-filters__button');
const picturesContainer = document.querySelector('.pictures');

let originalPhotos = [];
let renderFunction;

const shuffle = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const applyFilter = (filterId) => {
  let filteredPhotos = [];

  switch (filterId) {
    case 'filter-default':
      filteredPhotos = originalPhotos;
      break;
    case 'filter-random':
      filteredPhotos = shuffle(originalPhotos).slice(0, 10);
      break;
    case 'filter-discussed':
      filteredPhotos = [...originalPhotos].sort((a, b) => {
        const aCount = Array.isArray(a.comments) ? a.comments.length : (a.comments || 0);
        const bCount = Array.isArray(b.comments) ? b.comments.length : (b.comments || 0);
        return bCount - aCount;
      });
      break;
    default:
      filteredPhotos = originalPhotos;
  }

  // Очистка контейнера и отрисовка
  picturesContainer.querySelectorAll('.picture').forEach((el) => el.remove());
  renderFunction(filteredPhotos);
};

const debouncedApplyFilter = debounce((filterId) => {
  applyFilter(filterId);
}, 500);

filtersBlock.addEventListener('click', (evt) => {
  const button = evt.target.closest('.img-filters__button');
  if (!button) {
    return;
  }

  filterButtons.forEach((btn) => btn.classList.remove('img-filters__button--active'));
  button.classList.add('img-filters__button--active');

  debouncedApplyFilter(button.id);
});

export const initFilters = (photos, render) => {
  originalPhotos = photos;
  renderFunction = render;
  filtersBlock.classList.remove('img-filters--inactive');
};
