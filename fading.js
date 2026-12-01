const fadeTime = 800; 

const overlay = document.createElement('div');
overlay.style.cssText =
  'position:fixed; inset:0; background:black; z-index:9999; opacity:1; pointer-events:none;';
overlay.style.transition = `opacity ${fadeTime}ms ease`;
document.body.appendChild(overlay);

function fadeIn() {
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
}

requestAnimationFrame(() => requestAnimationFrame(fadeIn));

window.addEventListener('pageshow', event => {
  if (event.persisted) fadeIn();
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;

  if (event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      link.target === '_blank' || link.hasAttribute('download')) return;

  const href = link.getAttribute('href');
  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

  event.preventDefault();
  overlay.style.opacity = '1';
  overlay.style.pointerEvents = 'auto';

  setTimeout(() => {
    window.location.href = link.href;
  }, fadeTime);
});