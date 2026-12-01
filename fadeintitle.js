const title = document.querySelector('.TitleScreen img');
const menuItems = [title, ...document.querySelectorAll('.TitleScreen .hyperlinks')];

const startDelay = 300; 
const gap = 400;        
const duration = 500;  

menuItems.forEach(item => item.style.opacity = '0');

title.decode().catch(() => {}).finally(() => {
  menuItems.forEach((item, index) => {
    item.style.opacity = '1';
    item.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: duration,
        delay: startDelay + index * gap,
        easing: 'ease',
        fill: 'backwards'
      }
    );
  });
});

const outGap = 200;      
const outDuration = 500; 
let leaving = false;

document.querySelectorAll('.TitleScreen .hyperlinks').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || link.target === '_blank') return;

    event.preventDefault(); 
    if (leaving) return;
    leaving = true;

    const reversed = [...menuItems].reverse();
    const opacities = reversed.map(item => getComputedStyle(item).opacity);

    reversed.forEach((item, index) => {
      item.getAnimations().forEach(animation => animation.cancel());
      item.animate(
        [{ opacity: opacities[index] }, { opacity: 0 }],
        { duration: outDuration, delay: index * outGap, easing: 'ease', fill: 'both' }
      );
    });

    const textTime = (reversed.length - 1) * outGap + outDuration;

    setTimeout(() => {
      overlay.style.opacity = '1';
      setTimeout(() => window.location.href = link.href, fadeTime);
    }, textTime);
  });
});

window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  leaving = false;
  menuItems.forEach(item =>
    item.getAnimations().forEach(animation => animation.cancel())
  );
});