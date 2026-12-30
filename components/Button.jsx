const variants = {
  // The pinks from the "minimum" gradient on the home page
  primary: 'bg-pink-600 text-white hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600',
  // The border is an inset ring, so it doesn't make the button bigger than the others
  secondary:
    'bg-neutral-800 text-neutral-950 hover:bg-neutral-100 dark:inset-ring-neutral-700 dark:text-white dark:hover:bg-neutral-800',
  neutral: 'bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200',
}

/** Rounded button. Renders a link when `href` is set, otherwise a <button>. */
export function Button({ href, variant = 'primary', className = '', ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-7 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`

  return href ? <a href={href} className={classes} {...props} /> : <button type="button" className={classes} {...props} />
}
