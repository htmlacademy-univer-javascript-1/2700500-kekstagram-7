// Находим элементы
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const previewImg = document.querySelector('.img-upload__preview img');

const effectLevel = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelBlock = document.querySelector('.effect-level');
const effectsList = document.querySelector('.effects__list');

let currentScale = 100;

const updateScale = () => {
  scaleValue.value = `${currentScale}%`;
  previewImg.style.transform = `scale(${currentScale / 100})`;
};

scaleSmaller.addEventListener('click', () => {
  if (currentScale > 25) {
    currentScale -= 25;
    updateScale();
  }
});

scaleBigger.addEventListener('click', () => {
  if (currentScale < 100) {
    currentScale += 25;
    updateScale();
  }
});

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100,
  },
  start: 100,
  connect: 'lower',
  step: 1,
});

// По умолчанию слайдер скрыт (выбран эффект "Оригинал")
effectLevelBlock.classList.add('hidden');

// Функция применения эффекта к картинке
const applyEffect = (effectName, value) => {
  const val = parseFloat(value);
  switch (effectName) {
    case 'chrome':
      previewImg.style.filter = `grayscale(${val / 100})`;
      break;
    case 'sepia':
      previewImg.style.filter = `sepia(${val / 100})`;
      break;
    case 'marvin':
      previewImg.style.filter = `invert(${val}%)`;
      break;
    case 'phobos':
      previewImg.style.filter = `blur(${val * 0.03}px)`; // 3px при 100
      break;
    case 'heat':
      previewImg.style.filter = `brightness(${1 + val * 0.02})`; // 1..3 при 100
      break;
    default:
      previewImg.style.filter = 'none';
  }
};

// Обработчик изменения фильтра
effectsList.addEventListener('change', (evt) => {
  const effect = evt.target.value;

  // Сбрасываем слайдер на 100% при каждом переключении
  effectLevelSlider.noUiSlider.updateOptions({
    start: 100,
  });
  effectLevel.value = 100;

  // Сбрасываем зум (опционально, можно оставить)
  // previewImg.style.transform = 'none';

  if (effect === 'none') {
    effectLevelBlock.classList.add('hidden');
    previewImg.style.filter = 'none';
  } else {
    effectLevelBlock.classList.remove('hidden');
    applyEffect(effect, 100);
  }
});

// Обработчик перемещения ползунка
effectLevelSlider.noUiSlider.on('update', (values) => {
  const value = values[0];
  effectLevel.value = Math.round(value); // Записываем в скрытое поле

  const activeEffect = document.querySelector('.effects__radio:checked').value;
  if (activeEffect !== 'none') {
    applyEffect(activeEffect, value);
  }
});
