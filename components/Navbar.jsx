// Set external to true to show the external link icon after the label
const links = [
  { href: 'https://docs.kilomc.org', label: 'Docs', external: true },
  { href: '/news/', label: 'News', external: false },
  { href: '/contribute', label: 'Contribute', external: false },
]

export const socials = [
  {
    href: 'https://github.com/pyrogenous/kilocore',
    label: 'GitHub',
    icon: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    href: 'https://discord.gg/egHV9D7Ukc',
    label: 'Discord',
    icon: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z',
  },
]

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current'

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

export function Navbar({ path }) {
  const current = (href) => (href === path ? 'page' : undefined)

  return (
    <header className="sticky top-0 z-10  bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-6 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-4">
          <a href="/" aria-current={current('/')} className={`flex items-center gap-0.5 rounded-sm text-lg  ${focus}`}>
            {/* The logo is white, so invert it to black in light mode */}
            <span className="font-display tracking-[3px] sm:tracking-[6px] mt-0.5 font-medium">KILO</span>
          </a>
          <ul className="-mr-3 flex items-center sm:gap-1">
            {links.map(({ href, label, external }, index) => (
              <li key={index}>
                <a
                  href={href}
                  aria-current={current(href)}
                  className={`flex items-center gap-1 rounded-md px-2 py-2 text-sm sm:px-3 font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 aria-[current=page]:bg-neutral-100 aria-[current=page]:text-neutral-950 dark:text-white/90 dark:hover:bg-neutral-800 dark:hover:text-white dark:aria-[current=page]:bg-neutral-800 dark:aria-[current=page]:text-white ${focus}`}
                >
                  {label}
                  {external && <ExternalIcon />}
                </a>
              </li>
            ))}
          </ul>          
        </div>
        <ul className="-mr-2 flex items-center gap-1">
          {socials.map(({ href, label, icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className={`block rounded-md p-1.5 sm:p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-white/90 dark:hover:bg-neutral-800 dark:hover:text-white ${focus}`}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d={icon} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
