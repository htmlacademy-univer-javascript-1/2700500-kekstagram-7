import { openBigPicture } from './fullscreen.js';
import { renderThumbnails } from './thumbnails.js';
import { getRandomInteger, getRandomArrayElement } from './util.js';
import { NAMES, MESSAGES, DESCRIPTIONS } from './data.js';
import './form.js';
import './effects.js';

const createComment = (id) => ({
  id: id,
  avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
  message: Array.from({ length: getRandomInteger(1, 2) }, () => getRandomArrayElement(MESSAGES)).join(' '),
  name: getRandomArrayElement(NAMES),
});

const createComments = () => {
  const commentsCount = getRandomInteger(0, 30);
  const comments = [];

  for (let i = 0; i < commentsCount; i++) {
    comments.push(createComment(i + 1));
  }

  return comments;
};

const createPhoto = (index) => {
  const id = index + 1;

  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: createComments(),
  };
};

const photos = Array.from({ length: 25 }, (_, index) => createPhoto(index));
renderThumbnails(photos);
// Делегирование клика на контейнер с картинками
document.querySelector('.pictures').addEventListener('click', (evt) => {
  // Ищем ближайшую карточку (миниатюру), по которой кликнули
  const pictureElement = evt.target.closest('.picture');

  // Если кликнули не по карточке, выходим
  if (!pictureElement) {
    return;
  }

  evt.preventDefault(); // Отменяем переход по ссылке

  // Находим индекс карточки в массиве, чтобы взять данные
  // (поскольку мы отрисовали карточки по порядку, индекс совпадает)
  const allPictures = Array.from(document.querySelectorAll('.picture'));
  const index = allPictures.indexOf(pictureElement);

  // Берем данные из массива photos по индексу
  const pictureData = photos[index];

  // Открываем окно
  openBigPicture(pictureData);
});
