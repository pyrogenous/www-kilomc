import { Footer } from './Footer.jsx'
import { Navbar } from './Navbar.jsx'

export function Layout({ path, title, children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar path={path} />
      <main className="mx-auto w-full max-w-7xl grow px-6 py-12">
        {title && <h1 className="mb-4 text-3xl font-bold">{title}</h1>}
        {children}
      </main>
      <Footer />
    </div>
  )
}
