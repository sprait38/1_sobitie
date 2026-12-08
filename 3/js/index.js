// считываем кнопку
const goTopBtn = document.querySelector(".go-top");

// обработчик на скролл окна (с ограничением частоты вызовов)
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    trackScroll();
    ticking = false;
  });
});

// обработчик на нажатии
goTopBtn.addEventListener("click", goTop);

function trackScroll() {
  // вычисляем положение от верхушки страницы
  const scrolled = window.pageYOffset;
  // считаем высоту окна браузера
  const coords = document.documentElement.clientHeight;
  // если вышли за пределы первого окна — кнопка появляется, иначе исчезает
  goTopBtn.classList.toggle("go-top--show", scrolled > coords);
}

function goTop() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth",
  });
}

