document.querySelectorAll('.TitleScreen .hyperlinks').forEach(link => {
  const left = document.createElement('span');
  left.textContent = '< ';
  left.style.visibility = 'hidden';

  const right = document.createElement('span');
  right.textContent = ' >';
  right.style.visibility = 'hidden';

  link.prepend(left);
  link.append(right);

  link.addEventListener('mouseenter', () => {
    left.style.visibility = 'visible';
    right.style.visibility = 'visible';
  });

  link.addEventListener('mouseleave', () => {
    left.style.visibility = 'hidden';
    right.style.visibility = 'hidden';
  });
});

const music = document.getElementById('bgMusic');

function startMusic() {
  music.muted = false;
  return music.play();
}

function startOnInteraction() {
  startMusic()
    .then(() => {
      document.removeEventListener('click', startOnInteraction);
      document.removeEventListener('keydown', startOnInteraction);
    })
    .catch(error => console.log('Music could not play:', error));
}

if (music) {
  startMusic().catch(() => {
    document.addEventListener('click', startOnInteraction);
    document.addEventListener('keydown', startOnInteraction);
  });
}