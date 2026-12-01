const pages = document.querySelectorAll('.page');

function showPage() {
  const id = location.hash.slice(1) || 'home';
  const exists = [...pages].some(page => page.id === id);
  const target = exists ? id : 'home';

  pages.forEach(page => {
    page.hidden = page.id !== target;
  });

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showPage);
showPage();