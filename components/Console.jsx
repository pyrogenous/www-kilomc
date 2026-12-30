/**
 * Console window that replays a server startup at its real speed. The animation is CSS only (see src/style.css).
 * `lines` are [milliseconds after launch, text]. `duration` is when the server answered its first status request.
 */
export function Console({ title, label, lines, duration, highlight = false }) {
  return (
    <figure
      aria-label={`${label} startup log, first response after ${duration} ms`}
      className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-300 shadow-lg dark:border-neutral-700"
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-neutral-800 bg-neutral-900 px-4 py-2 text-xs">
        <span className="truncate font-mono">{title}</span>
        <span
          aria-hidden="true"
          style={{ '--ms': duration, '--duration': `${duration}ms` }}
          className={`console-timer shrink-0 text-sm font-medium  ${highlight ? 'text-pink-400' : 'text-white'}`}
        />
      </figcaption>
      <div className="px-4 py-3 font-mono text-[11px] leading-relaxed wrap-anywhere whitespace-pre-wrap">
        {lines.map(([at, text]) => (
          <p key={text} style={{ '--at': `${at}ms` }} className="console-line">
            {text}
          </p>
        ))}
      </div>
    </figure>
  )
}
