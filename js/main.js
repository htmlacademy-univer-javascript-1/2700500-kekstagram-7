import { renderThumbnails } from './thumbnails.js';
import { getData } from './api.js';
import { openBigPicture } from './fullscreen.js';
import { initFilters } from './filters.js';
import './form.js';
import './effects.js';

let loadedPhotos = [];

getData()
  .then((photos) => {
    loadedPhotos = photos;
    renderThumbnails(photos);
    initFilters(photos, renderThumbnails); // Инициализация фильтров
  })
  .catch(() => {
    // Обработка ошибки
  });

// Делегирование клика для открытия полноэкранного режима
document.querySelector('.pictures').addEventListener('click', (evt) => {
  const pictureElement = evt.target.closest('.picture');
  if (!pictureElement) {
    return;
  }

  evt.preventDefault();

  const allPictures = Array.from(document.querySelectorAll('.picture'));
  const index = allPictures.indexOf(pictureElement);
  const pictureData = loadedPhotos[index];

  if (pictureData) {
    openBigPicture(pictureData);
  }
});
