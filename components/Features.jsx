// Technical details of the current release, checked against the kilocore source.
// Icons are stroked paths on a 24x24 grid.
const features = [
  {
    title: 'Written in Rust',
    text: 'From scratch, with no JVM, no garbage collector and no unsafe code of its own.',
    icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  },
  {
    title: 'One thread is enough',
    text: 'Tokio async I/O on a single thread, or one worker per core.',
    icon: 'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',
  },
  {
    title: 'Just one file',
    text: 'A binary of about 5 MB with fat LTO. Static musl builds on Linux.',
    icon: 'M14 3H6v18h12V7l-4-4v4h4M9.5 14l2.5 2.5 2.5-2.5M12 10.5v6',
  },
  {
    title: 'Pings are ready in advance',
    text: 'The status is serialized at startup. A ping only adds the protocol number.',
    icon: 'M13 2 4 14h7l-1 8 9-12h-7z',
  },
  {
    title: '200 players, 55 MB',
    text: 'All in one spot, on about 11% of a core. Chunks, chat and movement are encoded once and shared.',
    icon: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',
  },
  {
    title: 'Logins are encrypted',
    text: 'AES-128/CFB8 in online mode. The RSA key is only generated on the first login.',
    icon: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
  },
]

export function Features() {
  return (
    <section aria-labelledby="features" className="mx-auto max-w-7xl py-12">
      <h2 id="features" className="mb-6 text-2xl font-semibold">How it works inside</h2>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {features.map(({ title, text, icon }) => (
          <li key={title} className="rounded-lg bg-neutral-100 p-4 dark:bg-neutral-900">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6 text-pink-600 dark:text-pink-400"
            >
              <path d={icon} />
            </svg>
            <h3 className="mt-4 text-sm font-medium">{title}</h3>
            <p className="mt-1 text-sm leading-snug text-neutral-600 dark:text-neutral-400">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
