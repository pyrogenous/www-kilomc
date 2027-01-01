import { fileURLToPath } from 'node:url'
import { defineConfig, runnerImport } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { benchmarks } from './benchmarks.js'
import { writePages } from './news.js'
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

// The pages of the news are written from their posts, with the head of contribute.html
const news = writePages(readFileSync(new URL('./contribute.html', import.meta.url), 'utf8'))
const pages = ['index.html', 'software.html', 'contribute.html', 'get/index.html', 'benchmarks/index.html', ...news.files]

export default defineConfig({
  plugins: [tailwindcss(), staticReact, benchmarks(), seo(pages, news.posts)],
  // Multi-page site: unknown URLs return 404 instead of falling back to index.html
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: pages,
    },
  },
})
