import { renderToStaticMarkup } from 'react-dom/server'
import { Contribute } from '../pages/Contribute.jsx'
import { Download } from '../pages/Download.jsx'
import { Home } from '../pages/Home.jsx'
import { Software } from '../pages/Software.jsx'

const pages = {
  '/index.html': Home,
  '/software.html': Software,
  '/contribute.html': Contribute,
  '/get/index.html': Download,
}

/** Renders the React page for an HTML file to plain HTML. */
export function render(file) {
  const Page = pages[file]
  if (!Page) throw new Error(`No React page registered for ${file} in src/render.jsx`)
  return renderToStaticMarkup(<Page />)
}
