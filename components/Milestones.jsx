// Keep in step with docs/guide/milestones.md in the kilocore repository
const milestones = [
  { name: 'Showing up in the server list', text: 'Status, MOTD, icon and self-update.', status: 'done' },
  { name: 'Logging in', text: 'Authentication, encryption and compression.', status: 'done' },
  { name: 'Walking around a world', text: 'Join, chunks, movement and keep-alive.', status: 'done' },
  { name: 'Playing together', text: 'Player list, entity tracking and chat.', status: 'done' },
  { name: 'A world to build in', text: 'Terrain, blocks, items and survival basics.', status: 'done' },
  { name: 'Saving your progress', text: 'Saved worlds, and the land of Minecraft 26.3 from any seed.', status: 'done' },
]

const statuses = {
  done: { label: 'Done', bar: 'bg-pink-600 dark:bg-pink-500', text: 'text-pink-600 dark:text-pink-400' },
  next: { label: 'Next', bar: 'bg-pink-600/30 dark:bg-pink-500/30', text: 'text-neutral-950 dark:text-white' },
  planned: { label: 'Planned', bar: 'bg-neutral-200 dark:bg-neutral-800', text: 'text-neutral-600 dark:text-neutral-400' },
}

/** Progress through the milestones: a horizontal bar with one segment each, vertical on small screens. */
export function Milestones() {
  const done = milestones.filter(({ status }) => status === 'done').length

  return (
    <section aria-labelledby="milestones" className="mx-auto max-w-7xl py-12">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id="milestones" className="text-2xl font-semibold">How far we are</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {done} of {milestones.length} done
        </p>
      </div>
      <ol className="grid gap-2 md:grid-cols-3 lg:grid-cols-6">
        {milestones.map(({ name, text, status }, index) => (
          <li key={name} className="flex gap-4 md:flex-col">
            <span aria-hidden="true" className={`w-1 shrink-0 rounded-full md:h-1 md:w-full ${statuses[status].bar}`} />
            <div className="py-2 md:py-0 md:pr-4">
              <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                M{index + 1} · <span className={statuses[status].text}>{statuses[status].label}</span>
              </p>
              <h3 className="mt-1 text-sm font-medium">{name}</h3>
              <p className="mt-1 text-sm leading-snug text-neutral-600 dark:text-neutral-400">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
