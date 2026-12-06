const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const closeButton = document.querySelector('#picture-cancel');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeyDown);
};

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

closeButton.addEventListener('click', closeBigPicture);

const openBigPicture = (photoData) => {
  bigPictureImg.src = photoData.url;
  likesCount.textContent = photoData.likes;
  socialCaption.textContent = photoData.description;

  // --- Показываем блоки счётчика и кнопки СРАЗУ ---
  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');
  // ------------------------------------------------

  // Инициализируем счетчик показанных комментариев
  let shownCommentsCount = 5;
  const totalComments = photoData.comments.length;

  // Очищаем старые комментарии
  socialComments.innerHTML = '';

  // Функция для отрисовки комментариев
  const renderComments = () => {
    socialComments.innerHTML = ''; // Очищаем список перед обновлением
    const commentsToShow = photoData.comments.slice(0, shownCommentsCount);

    commentsToShow.forEach((comment) => {
      const commentItem = document.createElement('li');
      commentItem.classList.add('social__comment');

      commentItem.innerHTML = `
        <img class="social__picture" src="${comment.avatar}" alt="${comment.name}" width="35" height="35">
        <p class="social__text">${comment.message}</p>
      `;
      socialComments.append(commentItem);
    });

    // Обновляем счетчик
    commentCountBlock.innerHTML = `${Math.min(shownCommentsCount, totalComments)} из <span class="comments-count">${totalComments}</span> комментариев`;

    // Скрываем кнопку, если показаны все комментарии
    if (shownCommentsCount >= totalComments) {
      commentsLoader.classList.add('hidden');
    } else {
      commentsLoader.classList.remove('hidden');
    }
  };

  // Первая отрисовка (5 комментариев)
  renderComments();

  // Обработчик клика на кнопку "Загрузить ещё"
  commentsLoader.onclick = () => {
    shownCommentsCount += 5;
    renderComments();
  };

  // Показываем окно
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onEscKeyDown);
};

export { openBigPicture };
