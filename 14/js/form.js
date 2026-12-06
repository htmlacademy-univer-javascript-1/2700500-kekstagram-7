import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('.img-upload__cancel');
const previewImg = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

const closeForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  previewImg.src = 'img/upload-default-image.jpg';
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = 'none';
  });
  document.removeEventListener('keydown', onEscKeyDown);
};

const openForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
};

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    if (document.activeElement === document.querySelector('.text__hashtags') ||
        document.activeElement === document.querySelector('.text__description')) {
      return;
    }
    evt.preventDefault();
    closeForm();
  }
}

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      // СБРАСЫВАЕМ эффекты и масштаб для новой картинки
      previewImg.style.filter = 'none';
      previewImg.style.transform = 'scale(1)';
      effectPreviews.forEach((preview) => {
        preview.style.backgroundImage = `url(${e.target.result})`;
      });
    };
    reader.readAsDataURL(file);
    openForm();
  }
});

uploadCancel.addEventListener('click', closeForm);

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const hashtagsInput = document.querySelector('.text__hashtags');

const validateHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }
  const hashtags = value.toLowerCase().trim().split(/\s+/);
  if (hashtags.length > 5) {
    return false;
  }
  const isValid = hashtags.every((tag) => /^#[a-zA-Zа-яА-Я0-9_]{1,19}$/.test(tag));
  const uniqueHashtags = new Set(hashtags);
  const hasDuplicates = uniqueHashtags.size !== hashtags.length;
  return isValid && !hasDuplicates;
};

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Неправильный хэштег. Не более 5 тегов, каждый начинается с #, без пробелов и спецсимволов, до 20 символов, без повторов.'
);

const descriptionInput = document.querySelector('.text__description');

const validateDescription = (value) => {
  if (!value.trim()) {
    return true;
  }
  return value.length <= 140;
};

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не может быть длиннее 140 символов.'
);

const closeMessage = (message) => {
  message.remove();
  document.removeEventListener('keydown', onMessageEsc);
};

function onMessageEsc(evt) {
  if (evt.key === 'Escape') {
    const activeMessage = document.querySelector('.success, .error');
    if (activeMessage) {
      evt.preventDefault();
      closeMessage(activeMessage);
    }
  }
}

document.addEventListener('click', (evt) => {
  if (evt.target.classList.contains('success__button') || evt.target.classList.contains('error__button')) {
    const message = evt.target.closest('.success, .error');
    if (message) {
      closeMessage(message);
    }
  }
  if (evt.target.classList.contains('success') || evt.target.classList.contains('error')) {
    closeMessage(evt.target);
  }
});

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();

  if (isValid) {
    const formData = new FormData(uploadForm);
    const submitButton = uploadForm.querySelector('.img-upload__submit');
    submitButton.disabled = true;

    sendData(formData)
      .then(() => {
        closeForm();
        const successTemplate = document.querySelector('#success').content.querySelector('.success');
        const successMessage = successTemplate.cloneNode(true);
        document.body.append(successMessage);
        document.addEventListener('keydown', onMessageEsc);
      })
      .catch(() => {
        const errorTemplate = document.querySelector('#error').content.querySelector('.error');
        const errorMessage = errorTemplate.cloneNode(true);
        document.body.append(errorMessage);
        document.addEventListener('keydown', onMessageEsc);
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  }
});
