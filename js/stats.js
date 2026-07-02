/* ══ Floating stat counters ═══════════════════════════════════
   Numbers ease in (fade + rise) and count up from 0 to their
   target value the first time they scroll into view.
   ═══════════════════════════════════════════════════════════ */

function formatStatValue(value, format) {
  if (format === 'compact') {
    // e.g. 1660000 -> "1.66M"
    if (value >= 1000000) return (value / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M';
    if (value >= 1000) return (value / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(Math.round(value));
  }
  // Plain integer with comma separators
  return Math.round(value).toLocaleString('en-US');
}

// Ease-out cubic — quick start, gentle settle
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function animateStatValue(el) {
  const target = parseFloat(el.getAttribute('data-count-to'), 10);
  const format = el.getAttribute('data-format') || 'int';
  if (isNaN(target)) return;

  const duration = 1600; // ms
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);
    const current = target * eased;
    el.textContent = formatStatValue(current, format);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatStatValue(target, format);
    }
  }
  requestAnimationFrame(tick);
}

function initStatCounters() {
  const cards = document.querySelectorAll('.reveal-stat');
  if (!cards.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    cards.forEach(card => {
      card.classList.add('stat-visible');
      const valueEl = card.querySelector('[data-count-to]');
      if (valueEl) {
        const target = parseFloat(valueEl.getAttribute('data-count-to'), 10);
        valueEl.textContent = formatStatValue(target, valueEl.getAttribute('data-format') || 'int');
      }
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        setTimeout(() => {
          card.classList.add('stat-visible');
          const valueEl = card.querySelector('[data-count-to]');
          if (valueEl) animateStatValue(valueEl);
        }, index * 90);
        observer.unobserve(card);
      }
    });
  }, { threshold: 0.35 });

  cards.forEach(card => observer.observe(card));
}
