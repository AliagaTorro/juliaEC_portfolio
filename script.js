const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const year = document.querySelector('#year');

if (year) year.textContent = new Date().getFullYear();

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
