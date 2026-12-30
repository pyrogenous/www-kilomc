// Raises the footer wordmark once nearly all of it is in view, and lowers it again when scrolling away
const wordmark = document.querySelector('[data-wordmark]')

new IntersectionObserver(
  ([entry]) => {
    wordmark.toggleAttribute('data-reached', entry.intersectionRatio >= 0.9)
  },
  { threshold: 0.9 },
).observe(wordmark)
