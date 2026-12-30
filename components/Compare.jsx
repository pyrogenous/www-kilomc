function Side({ label, className = '' }) {
  return (
    <span className={`pointer-events-none absolute bottom-3 rounded-md bg-neutral-950/80 px-2.5 py-1 text-xs font-medium text-white ${className}`}>
      {label}
    </span>
  )
}

/** One recording. Without a `clip` it shows a visible placeholder, so an unfinished comparison is never mistaken for a real one. */
function Clip({ clip, label }) {
  if (!clip) {
    return (
      <div className="flex size-full items-center bg-neutral-800 text-center text-sm text-neutral-300">
        <p className="w-1/2 px-8">{label} recording missing</p>
      </div>
    )
  }
  return (
    <video
      src={`/videos/${clip}.mp4`}
      poster={`/videos/${clip}.webp`}
      aria-label={`${label} gameplay`}
      className="size-full object-cover"
      muted
      loop
      playsInline
      preload="metadata"
    />
  )
}

/**
 * Two recordings on top of each other with a draggable split. src/compare.js moves the split and keeps the videos in sync.
 * `left` and `right` are { label, clip }, where clip is the name of an .mp4 and a .webp poster in public/videos.
 */
export function Compare({ left, right }) {
  return (
    <div
      data-compare
      style={{ '--split': '50%' }}
      className="relative aspect-video overflow-hidden rounded-lg border border-neutral-200 bg-neutral-900 dark:border-neutral-800"
    >
      <Clip {...right} />
      <Side label={right.label} className="right-3" />
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]">
        <Clip {...left} />
        <Side label={left.label} className="left-3" />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="0.1"
        defaultValue="50"
        aria-label={`Split between ${left.label} and ${right.label}`}
        className="peer absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-(--split) w-0.5 -translate-x-1/2 bg-white outline-offset-2 outline-pink-500 peer-focus-visible:outline-2"
      >
        <span className="absolute top-1/2 left-1/2 grid size-9 -translate-1/2 place-items-center rounded-full bg-white text-neutral-950 shadow-md">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
          </svg>
        </span>
      </div>
      <button
        type="button"
        data-toggle
        className="absolute top-3 right-3 rounded-md bg-neutral-950/80 px-2.5 py-1 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Play
      </button>
      <script type="module" src="/src/compare.js" />
    </div>
  )
}
