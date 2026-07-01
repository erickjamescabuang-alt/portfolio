// Publications section behavior and accessibility support
function initPublications() {
  const cards = document.querySelectorAll('.publication-card');
  if (!cards.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cards.forEach(card => {
    card.tabIndex = 0;
    card.addEventListener('focus', () => card.classList.add('is-focused'));
    card.addEventListener('blur', () => card.classList.remove('is-focused'));
    if (!reduceMotion) {
      card.addEventListener('pointerenter', () => card.classList.add('is-hovered'));
      card.addEventListener('pointerleave', () => card.classList.remove('is-hovered'));
    }
  });
}

document.addEventListener('DOMContentLoaded', initPublications);
