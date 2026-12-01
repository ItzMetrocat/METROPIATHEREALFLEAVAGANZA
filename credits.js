const box = document.querySelector('.credits-box');
const title = box.querySelector('h1');
const content = document.querySelector('.credits-content');
const sections = [...content.querySelectorAll(':scope > section')];
const link = document.querySelector('.return-link');
const music = document.getElementById('bgMusic');

const pageTime = 800;     
const lineGap = 400;      
const lineDuration = 800; 
const holdTime = 2500;    
const segmentOut = 600;   
const exitTime = 400;     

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

content.style.display = 'flex';
content.style.flexDirection = 'column';

sections.forEach(section => {
  section.style.margin = 'auto 0'; 
  section.style.display = 'none';
});

const overlay = document.createElement('div');
overlay.style.cssText =
  'position:fixed; inset:0; background:black; z-index:9999; opacity:0; pointer-events:none;';
document.body.appendChild(overlay);

let current = 0;
let timer;
let leaving = false;

function fade(element, from, to, duration, delay = 0) {
  return element.animate(
    [{ opacity: from }, { opacity: to }],
    { duration, delay, fill: 'both' }
  );
}

function clearAnimations(element) {
  element.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
}

function showSegment(index, startDelay = 0) {
  const section = sections[index];
  const lines = [...section.children];

  clearAnimations(section);
  section.style.display = 'block';
  content.scrollTop = 0;

  lines.forEach((line, i) => {
    fade(line, 0, 1, lineDuration, startDelay + i * lineGap);
  });

  const showTime = startDelay + (lines.length - 1) * lineGap + lineDuration;
  timer = setTimeout(nextSegment, showTime + holdTime);
}

function nextSegment() {
  if (leaving) return;
  const section = sections[current];

  fade(section, 1, 0, segmentOut).onfinish = () => {
    if (leaving) return;
    section.style.display = 'none';
    clearAnimations(section);

    current = (current + 1) % sections.length;
    showSegment(current);
  };
}

function startPage() {
  current = 0;
  fade(overlay, 1, 0, pageTime);
  fade(box, 0, 1, 800, pageTime);
  fade(title, 0, 1, 800, pageTime + 300);
  showSegment(current, pageTime + 800);
  fade(link, 0, 1, 800, pageTime + 1200);
}

startPage();

document.addEventListener('click', () => {
  music.play().catch(() => {});
});

link.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey) return;

  event.preventDefault();
  if (leaving) return;
  leaving = true;
  clearTimeout(timer);

  const items = [link, sections[current], title, box];
  const opacities = items.map(item => getComputedStyle(item).opacity);

  items.forEach((item, i) => {
    item.getAnimations().forEach(animation => animation.cancel());
    fade(item, opacities[i], 0, exitTime, i * 200);
  });

  const blackFade = fade(overlay, 0, 1, pageTime, 600 + exitTime);
  blackFade.onfinish = () => window.location.href = link.href;
});

window.addEventListener('pageshow', event => {
  if (!event.persisted) return;

  clearTimeout(timer);
  [overlay, box, link].forEach(clearAnimations);
  sections.forEach(section => section.style.display = 'none');
  leaving = false;
  startPage();
});