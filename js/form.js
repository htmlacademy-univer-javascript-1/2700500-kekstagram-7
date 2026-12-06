// Находим элементы формы
const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('.img-upload__cancel');
const previewImg = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

// Функция закрытия формы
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

// Функция открытия формы
const openForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
};

// Закрытие по Esc (с проверкой фокуса)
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

// --- Слушатели событий ---

// Открытие формы при выборе файла
uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      effectPreviews.forEach((preview) => {
        preview.style.backgroundImage = `url(${e.target.result})`;
      });
    };
    reader.readAsDataURL(file);
    openForm();
  }
});

// Закрытие формы по кнопке
uploadCancel.addEventListener('click', closeForm);
// --- ВАЛИДАЦИЯ ---

// Создаем экземпляр Pristine для нашей формы
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

// 1. Валидация хэштегов
const hashtagsInput = document.querySelector('.text__hashtags');

const validateHashtags = (value) => {
  // Если поле пустое — это не ошибка (хэштеги необязательны)
  if (!value.trim()) {
    return true;
  }

  const hashtags = value.toLowerCase().trim().split(/\s+/);

  // Проверка: не больше 5 хэштегов
  if (hashtags.length > 5) {
    return false;
  }

  // Проверка каждого хэштега
  const isValid = hashtags.every((tag) => {
    // Должен начинаться с #
    // Длина от 2 до 20 символов (включая #)
    // Только буквы, цифры и символы подчеркивания (без пробелов и спецсимволов)
    const regex = /^#[a-zA-Zа-яА-Я0-9_]{1,19}$/;
    return regex.test(tag);
  });

  // Проверка на дубликаты
  const uniqueHashtags = new Set(hashtags);
  const hasDuplicates = uniqueHashtags.size !== hashtags.length;

  return isValid && !hasDuplicates;
};

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Неправильный хэштег. Проверьте: не более 5 тегов, каждый начинается с #, без пробелов и спецсимволов, до 20 символов, без повторов.'
);

// 2. Валидация комментария
const descriptionInput = document.querySelector('.text__description');

const validateDescription = (value) => {
  // Комментарий необязателен
  if (!value.trim()) {
    return true;
  }
  // Максимум 140 символов
  return value.length <= 140;
};

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не может быть длиннее 140 символов.'
);

// 3. Обработка отправки формы
// 3. Обработка отправки формы
uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  const isValid = pristine.validate();

  if (isValid) {
    const formData = new FormData(uploadForm);

    // Блокируем кнопку на время отправки (по заданию)
    const submitButton = uploadForm.querySelector('.img-upload__submit');
    submitButton.disabled = true;

    fetch('https://29.javascript.htmlacademy.pro/kekstagram', {
      method: 'POST',
      body: formData,
    })
      .then((response) => {
        if (response.ok) {
          // Показываем сообщение об успехе (если оно есть в HTML)
          const successTemplate = document.querySelector('#success').content.querySelector('.success');
          const successMessage = successTemplate.cloneNode(true);
          document.body.append(successMessage);

          // Закрываем форму после успешной отправки
          closeForm();
        } else {
          throw new Error('Ошибка отправки');
        }
      })
      .catch(() => {
        // Показываем сообщение об ошибке
        const errorTemplate = document.querySelector('#error').content.querySelector('.error');
        const errorMessage = errorTemplate.cloneNode(true);
        document.body.append(errorMessage);
      })
      .finally(() => {
        // Разблокируем кнопку в любом случае
        submitButton.disabled = false;
      });
  }
});
