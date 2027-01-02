import { loadBenchmarks } from '../benchmarks.js'
import { socials } from './Navbar.jsx'

const [latest] = loadBenchmarks()

const quicklinks = [
  {
    title: 'Resources',
    links: [
      { href: '/get/', label: 'Download' },
      { href: 'https://docs.kilomc.org', label: 'Docs' },
      { href: '/news/', label: 'News' },
      { href: '/benchmarks/', label: 'Benchmarks' },
    ],
  },
  {
    title: 'Community',
    links: [{ href: '/contribute', label: 'Contribute' }, ...socials],
  },
]

// KILO in Clash Display Medium, as outlines so it scales to the full width
const letters = [
  'M108 400L108 680L0 680L0 10L108 10L108 296L311 296L507 10L635 10L401 341L634 680L506 680L313 400Z',
  'M853 10L853 680L745 680L745 10Z',
  'M1484 583L1484 680L963 680L963 10L1071 10L1071 583Z',
  'M1943 690Q1785 690 1690 596Q1594 501 1594 345Q1594 189 1690 95Q1785 0 1943 0Q2102 0 2198 94Q2293 188 2293 345Q2293 502 2198 596Q2102 690 1943 690ZM1766 528Q1823 586 1943 586Q2063 586 2121 528Q2179 469 2179 345Q2179 220 2121 162Q2063 103 1943 103Q1823 103 1766 162Q1708 220 1708 345Q1708 470 1766 528Z',
]

/** Top half of a large KILO that jumps up from the bottom edge. src/footer.js sets data-reached when it scrolls into view. */
function Wordmark() {
  return (
    <div data-wordmark aria-hidden="true" className="group mx-auto w-full max-w-8xl overflow-hidden px-6 pt-[4%]">
      {/* The letters are 690 tall: half that height in the viewBox cuts them at the middle */}
      <svg viewBox="0 0 2293 345" fill="currentColor" className="block w-full overflow-visible text-neutral-200 dark:text-neutral-800">
        {letters.map((d, index) => (
          <path
            key={index}
            d={d}
            style={{ transitionDelay: `${index * 80}ms` }}
            className="translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-data-reached:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none noscript:translate-y-0"
          />
        ))}
      </svg>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-neutral-100 pt-12 dark:bg-neutral-900">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 md:flex-row">
        <div className="max-w-md space-y-2 text-xs text-neutral-600 dark:text-white/80">
          <p>
            * Startup time and memory usage tested on Windows 11 Pro (Intel Core i5-14600KF, 31.8 GiB RAM), with Kilocore
            configured with <code>workers=1</code> pinned to CPUs 2–3. Measured with Kilocore {latest.version}{' '}
            (commit <code>{latest.commit}</code>). Full ping load uses fresh TCP connections closed with RST. Startup is
            the median time from launch to the first status response; vanilla is Minecraft 26.3 on Java 25 with default
            settings and an existing world. Results vary by
            system and configuration.
          </p>
          <p className="mt-4">
            Kilo is not an official Minecraft product. It is not approved by or associated with Mojang or Microsoft.
            Minecraft is a trademark of Microsoft.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-12 gap-y-8 text-sm">
          {quicklinks.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-medium">{title}</h2>
              <ul className="mt-3 space-y-2">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="rounded-sm text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:text-white/80 dark:hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <Wordmark />
      <script type="module" src="/src/footer.js" />
    </footer>
  )
}
