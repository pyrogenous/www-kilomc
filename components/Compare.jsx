/**
 * A recording and the same picture seen through source code, on top of each other with a draggable split.
 * src/compare.js moves the split and uses the text of src/code.txt as a mask for the video.
 * `clip` is the name of an .mp4 and a .webp poster in public/videos.
 */
export function Compare({ clip, label, left, right }) {
  return (
    <div
      data-compare
      style={{ '--split': '50%' }}
      className="relative aspect-video overflow-hidden rounded-lg bg-neutral-950"
    >
      <video
        src={`/videos/${clip}.mp4`}
        poster={`/videos/${clip}.webp`}
        aria-label={label}
        className="size-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-neutral-950 [clip-path:inset(0_0_0_var(--split))]">
        <canvas aria-hidden="true" className="size-full" />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="0.1"
        defaultValue="50"
        aria-label={`Split between ${left} and ${right}`}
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
      <script type="module" src="/src/compare.js" />
    </div>
  )
}
