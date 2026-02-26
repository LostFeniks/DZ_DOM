// ====== КНИГА ======
const book = document.getElementById('book');


// ======================================================
// 1. ИЗМЕНЕНИЕ РАЗМЕРА ШРИФТА
// ======================================================

const fontSizes = document.querySelectorAll('.font-size');

fontSizes.forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    // убираем активный класс у всех
    fontSizes.forEach(el => {
      el.classList.remove('font-size_active');
    });

    // ставим активный текущему
    this.classList.add('font-size_active');

    // удаляем старые классы размера
    book.classList.remove('book_fs-small');
    book.classList.remove('book_fs-big');

    // получаем размер
    const size = this.dataset.size;

    if (size === 'small') {
      book.classList.add('book_fs-small');
    }

    if (size === 'big') {
      book.classList.add('book_fs-big');
    }
  });
});


// ======================================================
// 2. ЦВЕТ ТЕКСТА (повышенный уровень)
// ======================================================

const textColors = document.querySelectorAll('[data-text-color]');

textColors.forEach(color => {
  color.addEventListener('click', function (event) {
    event.preventDefault();

    // активный цвет
    textColors.forEach(el => {
      el.classList.remove('color_active');
    });

    this.classList.add('color_active');

    // удаляем предыдущие цвета текста
    book.classList.remove(
      'book_color-black',
      'book_color-gray',
      'book_color-whitesmoke'
    );

    // добавляем новый
    const textColor = this.dataset.textColor;
    book.classList.add(`book_color-${textColor}`);
  });
});


// ======================================================
// 3. ЦВЕТ ФОНА (повышенный уровень)
// ======================================================

const bgColors = document.querySelectorAll('[data-bg-color]');

bgColors.forEach(color => {
  color.addEventListener('click', function (event) {
    event.preventDefault();

    // активный фон
    bgColors.forEach(el => {
      el.classList.remove('color_active');
    });

    this.classList.add('color_active');

    // удаляем старые фоны
    book.classList.remove(
      'book_bg-black',
      'book_bg-gray',
      'book_bg-white'
    );

    // добавляем новый
    const bgColor = this.dataset.bgColor;
    book.classList.add(`book_bg-${bgColor}`);
  });
});
