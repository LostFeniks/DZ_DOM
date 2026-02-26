// находим ВСЕ ротаторы на странице
const rotators = Array.from(document.querySelectorAll('.rotator'));

rotators.forEach(rotator => {

  const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
  let index = cases.findIndex(el =>
    el.classList.contains('rotator__case_active')
  );

  function rotate() {

    // убираем активный класс
    cases[index].classList.remove('rotator__case_active');

    // следующий элемент (зацикливание)
    index++;
    if (index >= cases.length) {
      index = 0;
    }

    const activeCase = cases[index];

    // добавляем активный класс
    activeCase.classList.add('rotator__case_active');

    // --- повышенный уровень сложности ---
    // меняем цвет
    const color = activeCase.dataset.color;
    if (color) {
      activeCase.style.color = color;
    }

    // скорость смены
    const speed = Number(activeCase.dataset.speed) || 1000;

    // запускаем следующий цикл
    setTimeout(rotate, speed);
  }

  // старт ротатора
  const startSpeed = Number(cases[index].dataset.speed) || 1000;
  setTimeout(rotate, startSpeed);
});
