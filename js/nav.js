const navLinks = Array.from(document.querySelectorAll('nav .nav-links a[href^="#"]'));

function initNavigation() {
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const targetId = entry.target.id;
      const matchingLink = navLinks.find(
        link => link.getAttribute('href') === `#${targetId}`
      );
      if (!matchingLink) return;
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.removeAttribute('aria-current'));
        matchingLink.setAttribute('aria-current', 'page');
      }
    });
  }, {
    // Wider rootMargin so sections with no top padding (like #photo) still trigger
    rootMargin: '-10% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}
