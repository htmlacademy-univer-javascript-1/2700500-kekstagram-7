const createPictureElement = (pictureData) => {
  const template = document.querySelector('#picture').content;
  const pictureElement = template.cloneNode(true);

  const img = pictureElement.querySelector('.picture__img');
  const likes = pictureElement.querySelector('.picture__likes');
  const comments = pictureElement.querySelector('.picture__comments');

  img.src = pictureData.url;
  img.alt = pictureData.description;
  likes.textContent = pictureData.likes;
  // Если comments - массив, выводим его длину, иначе само число
  comments.textContent = Array.isArray(pictureData.comments) ? pictureData.comments.length : pictureData.comments;

  return pictureElement;
};

const renderThumbnails = (pictures) => {
  const picturesContainer = document.querySelector('.pictures');
  // Очищаем контейнер от старых карточек
  picturesContainer.querySelectorAll('.picture').forEach((el) => el.remove());

  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.append(createPictureElement(picture));
  });

  picturesContainer.append(fragment);
};

export { renderThumbnails };
