import { Button } from '../components/Button.jsx'
import { Layout } from '../components/Layout.jsx'
import { Milestones } from '../components/Milestones.jsx'
import { Sponsors } from '../components/Sponsors.jsx'
import { companyTiers, memberships } from '../src/sponsors.js'

const coffeePage = 'https://buymeacoffee.com/kilodev'
// Buy Me a Coffee has no public total, so update `raised` by hand
const goal = { currency: '€', raised: 0, target: 100 }

const repo = 'https://github.com/pyrogenous/kilocore'
const discord = 'https://discord.gg/egHV9D7Ukc'

const otherWays = [
  { title: 'Write code', text: 'Pick something up and send a pull request.', action: 'Open the repository', href: repo },
  { title: 'Report a bug', text: 'Tell us what broke and how to make it happen again.', action: 'Open an issue', href: `${repo}/issues` },
  { title: 'Join the chat', text: 'Ask questions, share ideas, help someone get started.', action: 'Join Discord', href: discord },
]

const card = 'rounded-lg bg-neutral-100 p-6 dark:bg-neutral-900'
const muted = 'text-sm text-neutral-600 dark:text-neutral-400'
const link =
  'rounded-sm underline underline-offset-4 transition-colors hover:text-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:hover:text-pink-400'

const coffeeIcon = 'M4 9h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2.5M13 3v2.5'

function Icon({ path, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={path} />
    </svg>
  )
}

function CoffeeButton({ path = '', children, ...props }) {
  return (
    <Button href={coffeePage + path} {...props}>
      <Icon path={coffeeIcon} className="size-4" />
      {children}
    </Button>
  )
}

function Goal() {
  const { currency, raised, target } = goal
  const left = Math.max(target - raised, 0)

  return (
    <section aria-labelledby="goal" className={card}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="goal" className="text-lg font-medium">Monthly goal</h2>
        <p className="font-medium tabular-nums">
          {currency}{raised} of {currency}{target}
        </p>
      </div>
      <div
        role="progressbar"
        aria-labelledby="goal"
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={Math.min(raised, target)}
        className="mt-4 h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
      >
        <div className="h-full rounded-full bg-pink-600 dark:bg-pink-500" style={{ width: `${Math.min((raised / target) * 100, 100)}%` }} />
      </div>
      <p className={`mt-3 ${muted}`}>
        {left > 0 ? `${currency}${left} a month to go. It pays for time spent on Kilocore.` : 'We made it this month. Thank you!'}
      </p>
    </section>
  )
}

function Tiers({ tiers, className }) {
  return (
    <ul className={`grid gap-4 ${className}`}>
      {tiers.map(({ name, icon, price, perk, recommended }) => (
        <li key={name} className={`flex flex-col items-start rounded-lg p-6 ${recommended ? 'bg-pink-100 dark:bg-pink-950' : 'bg-neutral-100 dark:bg-neutral-900'}`}>
          <div className="flex min-h-8 w-full flex-wrap items-center justify-between gap-2">
            <Icon path={icon} className="size-8 text-pink-600 dark:text-pink-400" />
            {recommended && <span className="rounded-full bg-pink-600 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-pink-700">Recommended</span>}
          </div>
          <h3 className="mt-4 text-lg font-medium">{name}</h3>
          <p className="mt-2">
            <span className="text-3xl font-semibold tracking-tight">{goal.currency}{price}</span>{' '}
            <span className={muted}>a month</span>
          </p>
          <p className={`mt-2 mb-6 ${muted}`}>{perk}</p>
          <CoffeeButton path="/membership" aria-label={`Choose ${name}, ${goal.currency}${price} a month`} className="mt-auto">
            Choose
          </CoffeeButton>
        </li>
      ))}
    </ul>
  )
}

export function Contribute() {
  return (
    <Layout path="/contribute">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
          Help us build{' '}
          <span className="bg-linear-to-r from-pink-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-pink-300 dark:to-pink-500">Kilocore</span>
        </h1>
        <p>It is free and built in the open. A coffee, a bug report or a pull request all move it forward.</p>
        <div className="pt-2">
          <CoffeeButton>Buy me a coffee</CoffeeButton>
        </div>
      </div>

      <div className="mt-6">
        <Milestones />
      </div>
      <Goal />

      <section aria-labelledby="membership" className="pt-24">
        <h2 id="membership" className="mb-2 text-2xl font-semibold">A coffee every month</h2>
        <p className={`mb-6 ${muted}`}>Counts toward the monthly goal. Cancel whenever you like.</p>
        <Tiers tiers={memberships} className="sm:grid-cols-2 lg:grid-cols-4" />
        <div className={`mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 ${card}`}>
          <div>
            <h3 className="text-lg font-medium">Just one coffee</h3>
            <p className={`mt-2 ${muted}`}>Pay once, as much as you want. We add your name to this page if you like.</p>
          </div>
          <CoffeeButton>Buy me a coffee</CoffeeButton>
        </div>
      </section>

      <section aria-labelledby="company" className="pt-24">
        <h2 id="company" className="mb-2 text-2xl font-semibold">Coffee for the whole team</h2>
        <p className={`mb-6 ${muted}`}>For hosting providers, studios and other companies that want to help.</p>
        <Tiers tiers={companyTiers} className="md:grid-cols-3" />
        <p className={`mt-4 ${muted}`}>
          Need something else?{' '}
          <a href={discord} className={link}>
            Talk to us on Discord
          </a>
          . Payments are handled by Buy Me a Coffee.
        </p>
      </section>

      <Sponsors />

      <section aria-labelledby="other" className="py-24">
        <h2 id="other" className="mb-6 text-2xl font-semibold">No money? No problem</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {otherWays.map(({ title, text, action, href }) => (
            <li key={title} className={`flex flex-col items-start ${card}`}>
              <h3 className="text-lg font-medium">{title}</h3>
              <p className={`mt-2 mb-4 ${muted}`}>{text}</p>
              <a
                href={href}
                className={`mt-auto text-sm font-medium ${link}`}
              >
                {action}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  )
}
