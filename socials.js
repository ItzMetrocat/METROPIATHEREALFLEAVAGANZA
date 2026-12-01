document.querySelectorAll('.social-link').forEach(link => {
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