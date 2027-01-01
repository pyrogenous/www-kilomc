import { renderToStaticMarkup } from 'react-dom/server'
import { Benchmarks } from '../pages/Benchmarks.jsx'
import { Contribute } from '../pages/Contribute.jsx'
import { Download } from '../pages/Download.jsx'
import { Home } from '../pages/Home.jsx'
import { News, Post } from '../pages/News.jsx'
import { Software } from '../pages/Software.jsx'

const pages = {
  '/index.html': Home,
  '/software.html': Software,
  '/contribute.html': Contribute,
  '/get/index.html': Download,
  '/benchmarks/index.html': Benchmarks,
  '/news/index.html': News,
}

/** Renders the React page for an HTML file to plain HTML. */
export function render(file) {
  const slug = file.match(/^\/news\/([^/]+)\/index\.html$/)?.[1]
  if (slug) return renderToStaticMarkup(<Post slug={slug} />)
  const Page = pages[file]
  if (!Page) throw new Error(`No React page registered for ${file} in src/render.jsx`)
  return renderToStaticMarkup(<Page />)
}
