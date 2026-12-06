import { renderThumbnails } from './thumbnails.js';
import { getData } from './api.js';
import { openBigPicture } from './fullscreen.js';
import './form.js';
import './effects.js';

// Переменная для хранения данных с сервера
let loadedPhotos = [];

// Загружаем данные с сервера
getData()
  .then((photos) => {
    loadedPhotos = photos; // Сохраняем данные для обработчика клика
    renderThumbnails(photos); // Отрисовываем миниатюры
  })
  .catch(() => {
    // Обработка ошибки (пока просто игнорируем, позже добавим сообщение)
  });

// Делегирование клика для открытия полноэкранного режима
document.querySelector('.pictures').addEventListener('click', (evt) => {
  const pictureElement = evt.target.closest('.picture');
  if (!pictureElement) {
    return;
  }

  evt.preventDefault();

  // Находим индекс карточки в списке отрисованных элементов
  const allPictures = Array.from(document.querySelectorAll('.picture'));
  const index = allPictures.indexOf(pictureElement);

  // Берем данные из загруженного массива
  const pictureData = loadedPhotos[index];

  // Если данные найдены — открываем окно
  if (pictureData) {
    openBigPicture(pictureData);
  }
});
