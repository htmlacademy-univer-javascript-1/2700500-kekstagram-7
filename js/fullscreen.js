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

  // Показываем блоки счётчика и кнопки
  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  let shownCommentsCount = 5;
  const totalComments = photoData.comments.length;

  socialComments.innerHTML = '';

  const renderComments = () => {
    socialComments.innerHTML = '';
    const commentsToShow = photoData.comments.slice(0, shownCommentsCount);

    commentsToShow.forEach((comment) => {
      const commentItem = document.createElement('li');
      commentItem.classList.add('social__comment');

      const img = document.createElement('img');
      img.classList.add('social__picture');
      img.src = comment.avatar;
      img.alt = comment.name;
      img.width = 35;
      img.height = 35;

      const text = document.createElement('p');
      text.classList.add('social__text');
      text.textContent = comment.message;

      commentItem.append(img, text);
      socialComments.append(commentItem);
    });

    commentCountBlock.innerHTML = `${Math.min(shownCommentsCount, totalComments)} из <span class="comments-count">${totalComments}</span> комментариев`;

    if (shownCommentsCount >= totalComments) {
      commentsLoader.classList.add('hidden');
    } else {
      commentsLoader.classList.remove('hidden');
    }
  };

  renderComments();

  commentsLoader.onclick = () => {
    shownCommentsCount += 5;
    renderComments();
  };

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onEscKeyDown);
};

export { openBigPicture };
