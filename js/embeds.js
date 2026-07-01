function initEmbeds() {
  const embedElements = document.querySelectorAll('.yt-embed-wrap iframe, .fb-embed-wrap iframe');
  embedElements.forEach((iframe) => {
    if (!iframe.hasAttribute('loading')) {
      iframe.setAttribute('loading', 'lazy');
    }
    if (!iframe.hasAttribute('referrerpolicy')) {
      iframe.setAttribute('referrerpolicy', 'no-referrer');
    }
  });
}
