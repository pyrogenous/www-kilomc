// Split view of a recording and the same picture seen through source code (components/Compare.jsx)
import code from './code.txt?raw'

const compare = document.querySelector('[data-compare]')
const slider = compare.querySelector('input')
const video = compare.querySelector('video')
const canvas = compare.querySelector('canvas')
const context = canvas.getContext('2d')

const split = () => compare.style.setProperty('--split', `${slider.value}%`)
slider.addEventListener('input', split)
split() // The browser may restore an earlier slider position on reload

const SWEEP = 0.9 // Seconds to replace one row of code
const PAUSE = 0.14 // Seconds until the next row starts to change
const mask = document.createElement('canvas') // The code, opaque on transparent
const pen = mask.getContext('2d')
let columns, cellWidth, cellHeight
let rows = [] // For each row, the line of code it shows, and how far it is changed (1 = done)
let nextLine = 0
let wait = 0
let picture // What was drawn last: the video, or its poster until the video has loaded

/** Writes columns `from` to `to` of a row, in place of what was there. The code starts over at its end. */
function write(row, from = 0, to = columns) {
  pen.save()
  pen.beginPath()
  pen.rect(from * cellWidth, row * cellHeight, (to - from) * cellWidth, cellHeight)
  pen.clip()
  pen.clearRect(0, 0, mask.width, mask.height)
  for (let column = from; column < to; column++) {
    const character = code[(rows[row].line * columns + column) % code.length]
    pen.fillText(character, (column + 0.5) * cellWidth, (row + 0.5) * cellHeight)
  }
  pen.restore()
}

/** Fits the code to the size of the view */
function layout() {
  const { width, height } = compare.getBoundingClientRect()
  if (!width) return
  const scale = Math.min(devicePixelRatio || 1, 2)
  canvas.width = mask.width = Math.round(width * scale)
  canvas.height = mask.height = Math.round(height * scale)
  columns = Math.round(Math.min(150, Math.max(70, width / 5.5)))
  cellWidth = canvas.width / columns
  const count = Math.round(canvas.height / (cellWidth * 1.6))
  cellHeight = Math.ceil(canvas.height / count) // Whole pixels, or thin strokes like - fade away
  rows = Array.from({ length: count }, (_, line) => ({ line, done: 1 }))
  nextLine = count
  pen.font = `900 ${cellWidth * 1.76}px ui-monospace, Consolas, Menlo, monospace`
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  rows.forEach((_, row) => write(row))
  draw()
}

/** Replaces the code where it stands: here and there a row is written anew from left to right */
function change(seconds) {
  seconds = Math.min(seconds, 0.25)
  rows.forEach((row, index) => {
    if (row.done === 1) return
    const from = Math.floor(row.done * columns)
    row.done = Math.min(1, row.done + seconds / SWEEP)
    write(index, from, Math.floor(row.done * columns))
  })
  wait -= seconds
  if (wait > 0) return
  wait = PAUSE
  // Any row that is not changing, but not one of those that changed last
  const idle = rows.filter((row) => row.done === 1).sort((a, b) => a.line - b.line)
  const row = idle[Math.floor((Math.random() * idle.length) / 2)]
  if (row) Object.assign(row, { line: nextLine++, done: 0 })
}

/** Cuts the code out of the current frame: the picture shows only inside the characters */
function draw() {
  if (!picture || !canvas.width) return
  context.globalCompositeOperation = 'copy'
  context.drawImage(picture, 0, 0, canvas.width, canvas.height)
  context.globalCompositeOperation = 'destination-in'
  context.drawImage(mask, 0, 0)
}

const poster = new Image()
poster.onload = () => {
  picture ??= poster
  draw()
}
poster.src = video.poster
new ResizeObserver(layout).observe(compare)

const show = () => {
  if (video.readyState < 2) return
  picture = video
  draw()
}
video.addEventListener('seeked', show)
let following = false
let last = 0
function next() {
  const now = performance.now()
  if (following) change((now - last) / 1000)
  last = now
  show()
  following = !video.paused
  if (!following) return
  if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(next)
  else requestAnimationFrame(next)
}
const start = () => {
  if (!following) next()
}
video.addEventListener('play', start)
if (!video.paused) start() // Autoplay may have started before this script

// Plays only while in view
new IntersectionObserver(([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.25 }).observe(compare)
