import { fileURLToPath } from 'node:url'
import { defineConfig, runnerImport } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { seo } from './seo.js'

const renderer = fileURLToPath(new URL('./src/render.jsx', import.meta.url))

// Replaces <!-- app --> in each HTML file with its React page, rendered to plain HTML.
// React runs only here, so no JavaScript is sent to the browser.
const staticReact = {
  name: 'static-react',
  transformIndexHtml: {
    order: 'pre',
    async handler(html, { path }) {
      const { module } = await runnerImport(renderer)
      return html.replace('<!-- app -->', () => module.render(path))
    },
  },
  handleHotUpdate({ file, server }) {
    if (file.endsWith('.jsx')) server.ws.send({ type: 'full-reload' })
  },
}

const pages = ['index.html', 'software.html', 'contribute.html', 'get/index.html']

export default defineConfig({
  plugins: [tailwindcss(), staticReact, seo(pages)],
  // Multi-page site: unknown URLs return 404 instead of falling back to index.html
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: pages,
    },
  },
})
