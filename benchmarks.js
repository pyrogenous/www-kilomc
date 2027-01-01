// The published benchmarks: folders benchmarks/<date>-<version>, each with the PDF report and
// its key figures, written by `kilotools bench --publish`.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const folder = fileURLToPath(new URL('./benchmarks/', import.meta.url))

/** The reports, newest first. */
export function loadBenchmarks() {
  if (!existsSync(folder)) return []
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => ({ name, ...JSON.parse(readFileSync(`${folder}${name}/report.json`, 'utf8')) }))
    .sort((a, b) => b.name.localeCompare(a.name, 'en', { numeric: true }))
}

/** Serves the PDF files in development and adds them to the build, at the same addresses. */
export const benchmarks = () => ({
  name: 'benchmarks',
  configureServer(server) {
    server.middlewares.use('/benchmarks', (request, response, next) => {
      const name = request.url.match(/^\/([\w.-]+)\/report\.pdf$/)?.[1]
      if (!name || !existsSync(`${folder}${name}/report.pdf`)) return next()
      response.setHeader('Content-Type', 'application/pdf')
      response.end(readFileSync(`${folder}${name}/report.pdf`))
    })
  },
  generateBundle() {
    for (const { name } of loadBenchmarks()) {
      this.emitFile({
        type: 'asset',
        fileName: `benchmarks/${name}/report.pdf`,
        source: readFileSync(`${folder}${name}/report.pdf`),
      })
    }
  },
})
