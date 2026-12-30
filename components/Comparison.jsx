// Checked in December 2026. Recheck a project's README and docs before changing its cells.
const servers = ['Kilocore', 'Pumpkin', 'Vanilla', 'Paper / Spigot', 'Folia']

// One value per server, in the order above. An array adds a short reason under the answer.
const rows = [
  ['No Java to install', 'Yes', 'Yes', 'No', 'No', 'No'],
  ['Small download, under 10 MB', 'Yes', 'No', 'No', 'No', 'No'],
  ['Open source', 'Yes', 'Yes', 'No', 'Yes', 'Yes'],
  ['Only lets real accounts in', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Uses all your CPU cores', ['Partly', 'If you turn it on'], 'Yes', ['Partly', 'Mostly just one'], ['Partly', 'Mostly just one'], 'Yes'],
  ['See and chat with your friends', ['No', 'Coming next'], 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Remembers your world', ['No', 'Planned'], 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Survival, with mobs and crafting', 'No', ['Partly', 'Still being built'], 'Yes', 'Yes', 'Yes'],
  ['Runs plugins', 'No', ['Yes', 'Made for Pumpkin'], 'No', 'Yes', ['Partly', 'Made for Folia']],
  ['Works behind a proxy like Velocity', 'No', 'Yes', 'No', 'Yes', 'Yes'],
]

// Stroked paths on a 24x24 grid
const icons = {
  Yes: { path: 'M5 12.5l4.5 4.5L19 7.5', color: 'text-pink-600 dark:text-pink-400' },
  Partly: { path: 'M6 12h12', color: 'text-neutral-950 dark:text-white' },
  No: { path: 'M7 7l10 10M17 7L7 17', color: 'text-neutral-400 dark:text-neutral-500' },
}

function Icon({ answer }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-5 shrink-0 ${icons[answer].color}`}
    >
      <path d={icons[answer].path} />
    </svg>
  )
}

// The Kilocore column stands out
const highlight = (index) => (index === 0 ? 'bg-neutral-100 dark:bg-neutral-900' : '')

export function Comparison() {
  return (
    <section aria-labelledby="comparison" className="mx-auto max-w-7xl py-12">
      <h2 id="comparison" className="mb-6 text-2xl font-semibold">Which server is right for you?</h2>
      {/* Focusable so the keyboard can scroll it sideways on small screens */}
      <div
        role="region"
        aria-labelledby="comparison"
        tabIndex={0}
        className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <table className="w-full min-w-3xl table-fixed text-left text-sm">
          <thead>
            <tr>
              <td className="w-1/4" />
              {servers.map((server, index) => (
                <th key={server} scope="col" className={`px-4 py-3 font-medium ${index === 0 ? 'rounded-t-lg' : ''} ${highlight(index)}`}>
                  {server}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([feature, ...answers]) => (
              <tr key={feature} className="border-t border-neutral-200 align-top dark:border-neutral-800">
                <th scope="row" className="py-3 pr-4 font-normal">{feature}</th>
                {answers.map((value, index) => {
                  const [answer, reason] = [value].flat()
                  return (
                    <td key={servers[index]} className={`relative px-4 py-3 ${highlight(index)}`}>
                      <Icon answer={answer} />
                      <span className="sr-only">{answer}</span>
                      {reason && <span className="mt-1 block text-xs text-neutral-600 dark:text-neutral-400">{reason}</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
        {Object.keys(icons).map((answer) => (
          <span key={answer} className="flex items-center gap-1">
            <Icon answer={answer} />
            {answer}
          </span>
        ))}
        <span>Checked in December 2026.</span>
      </div>
    </section>
  )
}
