import { companies, companyTiers, memberships, people } from '../src/sponsors.js'

const muted = 'text-sm text-neutral-600 dark:text-neutral-400'
const link =
  'rounded-sm underline underline-offset-4 transition-colors hover:text-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:hover:text-pink-400'

const price = ({ tier }) => [...memberships, ...companyTiers].find(({ name }) => name === tier)?.price ?? 0
const largest = Math.max(...companyTiers.map((tier) => tier.price))

// Bigger tiers first, as the perks promise
const sorted = (list) => list.toSorted((a, b) => price(b) - price(a))

function Sponsor({ sponsor }) {
  const { name, tier, url, logo, until } = sponsor
  const content = logo ? (
    // Logos sit on white so dark ones stay visible on the dark theme
    <img src={logo} alt={name} loading="lazy" className={`rounded-md bg-white object-contain p-2 ${price(sponsor) === largest ? 'h-20' : 'h-12'}`} />
  ) : (
    name
  )

  return (
    <li className="flex items-center justify-between gap-4 py-3">
      {url ? (
        <a href={url} rel="sponsored noopener" className={`min-w-0 font-medium wrap-anywhere ${link}`}>
          {content}
        </a>
      ) : (
        <span className="min-w-0 font-medium wrap-anywhere">{content}</span>
      )}
      <span className={`shrink-0 ${muted}`}>{until ? `${tier}, until ${until}` : tier}</span>
    </li>
  )
}

function List({ title, sponsors, empty }) {
  return (
    <div className="rounded-lg bg-neutral-100 p-6 dark:bg-neutral-900">
      <h3 className="font-medium">{title}</h3>
      {sponsors.length > 0 ? (
        <ul className="mt-2 divide-y divide-neutral-200 dark:divide-neutral-800">
          {sorted(sponsors).map((sponsor) => (
            <Sponsor key={sponsor.name} sponsor={sponsor} />
          ))}
        </ul>
      ) : (
        <p className={`mt-2 ${muted}`}>{empty}</p>
      )}
    </div>
  )
}

const tabs = [
  { id: 'now', label: 'Supporting us now', show: 'group-has-[#sponsors-now:checked]:grid', includes: ({ until }) => !until },
  { id: 'before', label: 'Supported us before', show: 'group-has-[#sponsors-before:checked]:grid', includes: ({ until }) => Boolean(until) },
]

const empty = {
  now: { companies: 'No companies yet. Yours could be the first.', people: 'Nobody yet. Want to be the first?' },
  before: { companies: 'None so far.', people: 'None so far.' },
}

/** Everyone in src/sponsors.js, in two tabs. The tabs are radio buttons, so they work without JavaScript. */
export function Sponsors() {
  return (
    <section aria-labelledby="sponsors" className="group pt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="sponsors" className="text-2xl font-semibold">The people behind it</h2>
        <fieldset className="flex rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900">
          <legend className="sr-only">Which sponsors to show</legend>
          {tabs.map(({ id, label }, index) => (
            <label
              key={id}
              className="relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 has-checked:bg-white has-checked:text-neutral-950 has-focus-visible:outline-2 has-focus-visible:outline-current dark:text-neutral-400 dark:hover:text-white dark:has-checked:bg-neutral-800 dark:has-checked:text-white"
            >
              <input type="radio" id={`sponsors-${id}`} name="sponsors" defaultChecked={index === 0} className="sr-only" />
              {label}
            </label>
          ))}
        </fieldset>
      </div>
      {tabs.map(({ id, show, includes }) => (
        <div key={id} className={`hidden items-start gap-4 md:grid-cols-2 ${show}`}>
          <List title="Companies" sponsors={companies.filter(includes)} empty={empty[id].companies} />
          <List title="People" sponsors={people.filter(includes)} empty={empty[id].people} />
        </div>
      ))}
    </section>
  )
}
