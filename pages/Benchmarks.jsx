import { loadBenchmarks } from '../benchmarks.js'
import { Button } from '../components/Button.jsx'
import { Layout } from '../components/Layout.jsx'

const card = 'rounded-lg bg-neutral-100 p-6 dark:bg-neutral-900'
const muted = 'text-sm text-neutral-600 dark:text-neutral-400'
const link =
  'rounded-sm font-medium underline underline-offset-4 transition-colors hover:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:hover:text-neutral-400'

const date = (iso) => new Date(iso).toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' })
const number = (value, digits = 0) =>
  value == null ? '–' : value.toLocaleString('en', { minimumFractionDigits: digits, maximumFractionDigits: digits })
const report = ({ name }) => `/benchmarks/${name}/report.pdf`

/** Text from a report. What the report hides is in it as full blocks, shown as a black bar. */
function Redacted({ children }) {
  return children.split(/(\u2588+)/).map((part, index) =>
    part.startsWith('\u2588') ? (
      <span key={index} className="inline-block h-[1em] w-20 bg-black align-text-bottom dark:ring-1 dark:ring-neutral-700">
        <span className="sr-only">hidden</span>
      </span>
    ) : (
      part
    ),
  )
}

function Figure({ value, unit, label }) {
  return (
    <li className={card}>
      <p className="text-lg font-semibold tracking-tight tabular-nums">
        {value} <span className="text-lg font-medium">{unit}</span>
      </p>
      <p className={`mt-1 ${muted}`}>{label}</p>
    </li>
  )
}

function Players({ runs }) {
  return (
    <section aria-labelledby="players" className="pt-12">
      <h2 id="players" className="mb-2 text-lg font-medium">How KC performs with many active players?</h2>
      <p className={`mb-6 max-w-3xl ${muted}`}>
        Simulated players walk around and chat, all within sight of each other: the hardest case, because everyone hears
        about everyone. 100% is one processor core.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-xl text-left text-sm tabular-nums">
          <thead className="text-neutral-600 dark:text-neutral-400">
            <tr className="*:pr-6 *:pb-3 *:font-medium">
              <th scope="col">Players</th>
              <th scope="col" className="w-2/5">Processor</th>
              <th scope="col">Memory, at most</th>
              <th scope="col">Messages per second</th>
              <th scope="col">Chat arrives after</th>
            </tr>
          </thead>
          <tbody>
            {runs.map(({ players, cpuPercent, peakMiB, packetsPerSecond, chatMs }) => (
              <tr key={players} className="*:py-3 *:pr-6 *:border-t *:border-neutral-200 dark:*:border-neutral-800">
                <th scope="row" className="font-medium">{number(players)}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <span className="h-2 grow rounded-full bg-neutral-200 dark:bg-neutral-800" aria-hidden="true">
                      <span
                        className="block h-full rounded-full bg-neutral-950 dark:bg-neutral-50"
                        style={{ width: `${Math.min(cpuPercent, 100)}%` }}
                      />
                    </span>
                    <span className="w-14 text-right">{number(cpuPercent, 1)}%</span>
                  </div>
                </td>
                <td>{number(peakMiB, 1)} MiB</td>
                <td>{number(packetsPerSecond)}</td>
                <td>{number(chatMs, 1)} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  )
}

function Latest({ benchmark }) {
  const { version, commit, server, command, machine, startup, load, players } = benchmark
  const conditions = [
    ['Server', server],
    ['KC version', `${version} (commit ${commit})`],
    ['Startup command', command],
    ['OS', machine.os],
    ['CPU (and cores)', `${machine.cpu}, ${machine.cores}`],
    ['RAM', machine.ram],
  ]
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-100 dark:bg-neutral-900 rounded-lg px-6 py-4">
        <h2 className="text-lg font-medium">
          Kilocore {version}
          <span className={`block font-normal ${muted}`}><time dateTime={benchmark.date}>Released on: {date(benchmark.date)}</time></span>
        </h2>
        <Button variant="primary" href={report(benchmark)}>Open the full report<ExternalIcon /></Button>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Figure value={number(startup.readyMs)} unit="ms" label={`From launch to the first answer, median of ${startup.runs} starts`} />
        <Figure value={number(startup.idleMiB, 1)} unit="MiB" label="Memory with nobody connected" />
        <Figure value={number(load.pingsPerSecond)} unit="/ s" label={`Server list checks, each on a new connection, using ${number(load.cpuPercent)}% of one core`} />
        <Figure value={number(startup.programMiB, 1)} unit="MiB" label="Size of the program" />
      </ul>
      <Players runs={players} />
      <section aria-labelledby="machine" className="pt-12">
        <h2 id="machine" className="mb-6 text-lg font-medium">For testing purposes this machine has been used</h2>
        <dl className={`space-y-3 text-sm ${card}`}>
          {conditions.map(([name, value]) => (
            <div key={name} className="gap-6 sm:flex">
              <dt className="w-40 shrink-0 font-medium">{name}</dt>
              <dd className="min-w-0 wrap-anywhere"><Redacted>{value}</Redacted></dd>
            </div>
          ))}
        </dl>
        <p className={`mt-4 ${muted}`}>
          Every machine is unique and results may vary. You can{' '}
          <a href="https://docs.kilomc.org/guide/performance" className={link}>run the same benchmark yourself</a>.
        </p>
      </section>
    </>
  )
}

export function Benchmarks() {
  const [latest, ...older] = loadBenchmarks()
  return (
    <Layout path="/benchmarks/">
      <div className="mb-12 max-w-3xl space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Trust <span className="bg-linear-to-r from-pink-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-pink-300 dark:to-pink-500">numbers</span>, not words :)</h1>
        <p>We measure Kilocore again for every milestone and major change, and publish what we find.</p>
      </div>
      {latest ? <Latest benchmark={latest} /> : <p className={muted}>There are no published benchmarks yet.</p>}
      {older.length > 0 && (
        <section aria-labelledby="older" className="pt-12">
          <h2 id="older" className="mb-4 text-lg font-medium">Check older benchmarks</h2>
          <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-neutral-100 dark:bg-neutral-900 rounded-lg px-5">
            {older.map((benchmark) => (
              <li key={benchmark.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <a href={report(benchmark)} className={link}>Kilocore {benchmark.version}</a>
                <span className={`tabular-nums ${muted}`}>
                  Released on: <time dateTime={benchmark.date}>{date(benchmark.date)}</time>
                  
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Layout>
  )
}
