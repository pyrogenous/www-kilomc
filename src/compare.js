// Split-view video comparison (components/Compare.jsx)
const compare = document.querySelector('[data-compare]')
const slider = compare.querySelector('input')
const toggle = compare.querySelector('[data-toggle]')
const [main, ...others] = compare.querySelectorAll('video')

const split = () => compare.style.setProperty('--split', `${slider.value}%`)
slider.addEventListener('input', split)
split() // The browser may restore an earlier slider position on reload

// The first video leads; the other follows it, including when it loops
const sync = () => {
  for (const video of others) {
    if (Math.abs(video.currentTime - main.currentTime) > 0.08) video.currentTime = main.currentTime
  }
}
main.addEventListener('timeupdate', sync)
main.addEventListener('seeked', sync)
main.addEventListener('play', () => {
  toggle.textContent = 'Pause'
  for (const video of others) video.play().catch(() => {})
})
main.addEventListener('pause', () => {
  toggle.textContent = 'Play'
  for (const video of others) video.pause()
})

// Plays only while in view, unless the visitor paused it or prefers reduced motion
let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches
let visible = false
const update = () => (wanted && visible ? main.play().catch(() => {}) : main.pause())

toggle.addEventListener('click', () => {
  wanted = main.paused
  update()
})
new IntersectionObserver(
  ([entry]) => {
    visible = entry.isIntersecting
    update()
  },
  { threshold: 0.25 },
).observe(compare)
