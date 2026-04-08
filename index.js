const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
      icon.classList.replace('fa-xmark', 'fa-bars');
    }
  });
}

document.querySelectorAll('.lang-toggle').forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const dropdown = toggle.parentElement.querySelector('.lang-dropdown');
    dropdown.classList.toggle('show');
  });
});

document.querySelectorAll('.lang-dropdown li').forEach(item => {
  item.addEventListener('click', (e) => {
    const newLang = e.target.innerText;
    const container = e.target.closest('.lang-container') || e.target.closest('.lang-mobile');
    const currentLangSpan = container.querySelector('.current-lang');
    
    currentLangSpan.innerText = newLang;
    e.target.parentElement.classList.remove('show');
  });
});

window.addEventListener('click', () => {
  document.querySelectorAll('.lang-dropdown').forEach(d => d.classList.remove('show'));
});