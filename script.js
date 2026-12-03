const langButton = document.getElementById('langToggle');
let currentLang = 'id';
langButton.addEventListener('click', () => {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-id][data-en]').forEach(el => {
    // Keep the markup in the hero heading while switching its text.
    el.innerHTML = el.dataset[currentLang];
  });
  langButton.textContent = currentLang === 'id' ? 'EN' : 'ID';
});
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
