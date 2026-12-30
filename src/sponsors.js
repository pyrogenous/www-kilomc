// Prices are per month, in the currency of the goal on the contribute page.
// Icons are stroked paths on a 24x24 grid.
// Create the same tiers on Buy Me a Coffee, and only promise what the page or you can deliver.
export const memberships = [
  { name: 'Espresso', icon: 'M6 11h9v3a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4zM15 12h1a2 2 0 0 1 0 4h-1.5M4 21h13', price: 3, perk: 'Your name on this page.' },
  { name: 'Cappuccino', icon: 'M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M13 3v3', price: 5, perk: 'Your name on this page, with a link.', recommended: true },
  { name: 'Latte', icon: 'M6 3h12l-2 18H8zM6.7 9h10.6M7.3 14h9.4', price: 10, perk: 'Your name and link, above the smaller cups.' },
  { name: 'Whole pot', icon: 'M9 3h6M8 6h8l2 15H6zM8 8H6a3 3 0 0 0-3 3v2M16.3 8 20 6M7 14h10', price: 25, perk: 'Your name and link, at the very top.' },
]

export const companyTiers = [
  { name: 'Table', icon: 'M3 8h18M12 8v12M8 20h8M9 8V4h5v4', price: 50, perk: 'Company name and link on this page.' },
  { name: 'Counter', icon: 'M3 11h18M5 11v9h14v-9M9 15h6M8 11V8a4 4 0 0 1 8 0v3M12 4V3', price: 100, perk: 'Your logo and link on this page.' },
  { name: 'Whole café', icon: 'M4 4h16l1 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 12v9h14v-9M10 21v-5h4v5', price: 250, perk: 'A large logo and link, above every other company.' },
]

// Current and past sponsors. List only people who agreed to be named. Example entries:
//   { name: 'Alex', tier: 'Latte', url: 'https://example.com' }
//   { name: 'Example Hosting', tier: 'Counter', url: 'https://example.com', logo: '/sponsors/example.svg' }
//   { name: 'Sam', tier: 'One-time', until: '2027-01' }
// `until` (year-month) moves a sponsor to the past list. Logos go in public/sponsors.
export const companies = []
export const people = []
