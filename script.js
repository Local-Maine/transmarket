const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.addEventListener('click', event => {
  if (!event.target.matches('a')) return;
  navLinks.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
});
