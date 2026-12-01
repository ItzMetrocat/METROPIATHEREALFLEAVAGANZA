const link = document.querySelector('.return-link');

const left = document.createElement('span');
left.textContent = '< ';
left.style.visibility = 'hidden';

const right = document.createElement('span');
right.textContent = ' >';
right.style.visibility = 'hidden';

link.prepend(left);
link.append(right);

link.addEventListener('mouseenter', () => {
  left.style.visibility = right.style.visibility = 'visible';
});

link.addEventListener('mouseleave', () => {
  left.style.visibility = right.style.visibility = 'hidden';
});

const pageTime = 800;     
const inGap = 100;        
const inDuration = 700;   
const outGap = 25;        
const outDuration = 400;  


const overlay = document.createElement('div');
overlay.style.cssText =
  'position:fixed; inset:0; background:black; z-index:9999; opacity:0; pointer-events:none;';
document.body.appendChild(overlay);


const items = [...document.querySelectorAll(
  '.about-box, .about-box h1, .about-content h2, .about-content p, .about-content img, .return-link'
)];

let leaving = false;


function fadeIn() {
  overlay.animate(
    [{ opacity: 1 }, { opacity: 0 }],
    { duration: pageTime, fill: 'backwards' }
  );

  items.forEach((item, index) => {
    item.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: inDuration, delay: pageTime + index * inGap, fill: 'backwards' }
    );
  });
}

fadeIn();


link.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey) return;

  event.preventDefault();
  if (leaving) return;
  leaving = true;

  const reversed = [...items].reverse();
  const opacities = reversed.map(item => getComputedStyle(item).opacity);

  reversed.forEach((item, index) => {
    item.getAnimations().forEach(animation => animation.cancel());
    item.animate(
      [{ opacity: opacities[index] }, { opacity: 0 }],
      { duration: outDuration, delay: index * outGap, fill: 'both' }
    );
  });

  const itemsTime = (reversed.length - 1) * outGap + outDuration;

  const pageFade = overlay.animate(
    [{ opacity: 0 }, { opacity: 1 }],
    { duration: pageTime, delay: itemsTime, fill: 'forwards' }
  );

  pageFade.onfinish = () => window.location.href = link.href;
});

window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  leaving = false;
  [overlay, ...items].forEach(element =>
    element.getAnimations().forEach(animation => animation.cancel())
  );
  fadeIn();
})
