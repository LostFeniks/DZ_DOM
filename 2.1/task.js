const reveals = document.querySelectorAll('.reveal');

function showReveal() {
  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    // если элемент появился в области видимости
    if (elementTop < windowHeight) {
      element.classList.add('reveal_active');
    } else {
      element.classList.remove('reveal_active');
    }
  });
}

// проверка при скролле
window.addEventListener('scroll', showReveal);

// проверка при загрузке страницы
showReveal();
