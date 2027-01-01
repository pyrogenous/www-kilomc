// News posts. Their texts and images are not in this repository: they come from a folder with
//   posts/<slug>/post.json   title, description, cover, coverAlt, authors, status, published, updated
//   posts/<slug>/body.md     the text, with images of the same folder
//   authors/<login>.json     name; with <login>.webp, the picture
// Without that folder the site is built with an empty news page.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = import.meta.dirname
/** Where the HTML files for Vite are written. Git ignores it. */
const out = join(root, 'news')
const slugs = /^[a-z0-9]+(-[a-z0-9]+)*$/

const source = () =>
  [process.env.NEWS_DIR, join(root, 'news-content'), join(root, '..', 'kilomc-news')].filter(Boolean).map((dir) => resolve(dir)).find(existsSync)

const json = (file) => JSON.parse(readFileSync(file, 'utf8'))

/** Published posts, newest first. With `NEWS_DRAFTS=1` also the drafts, to look at them on this computer. */
export function loadPosts() {
  const dir = source()
  if (!dir || !existsSync(join(dir, 'posts'))) return []
  return readdirSync(join(dir, 'posts'))
    .filter((slug) => slugs.test(slug) && existsSync(join(dir, 'posts', slug, 'post.json')))
    .map((slug) => {
      const post = json(join(dir, 'posts', slug, 'post.json'))
      return {
        ...post,
        slug,
        folder: join(dir, 'posts', slug),
        body: readFileSync(join(dir, 'posts', slug, 'body.md'), 'utf8'),
        authors: post.authors.map((login) => ({
          login,
          name: json(join(dir, 'authors', `${login}.json`)).name || login,
          picture: join(dir, 'authors', `${login}.webp`),
        })),
      }
    })
    .filter(({ status }) => status === 'published' || process.env.NEWS_DRAFTS)
    .sort((a, b) => (b.published ?? '9').localeCompare(a.published ?? '9'))
}

const escape = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/** Writes one HTML file for the list and one for each post, and returns what vite.config.js and seo.js need. */
export function writePages(template) {
  const posts = loadPosts()
  rmSync(out, { recursive: true, force: true })
  const write = (folder, title, description) => {
    mkdirSync(folder, { recursive: true })
    const html = template
      .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/(<meta name="description" content=").*?"/, (_, start) => `${start}${escape(description)}"`)
    writeFileSync(join(folder, 'index.html'), html)
  }
  write(out, 'Kilocore news', 'Releases, progress and stories from the people who make Kilocore, the lightweight Minecraft server.')
  const pictures = new Set()
  for (const post of posts) {
    const folder = join(out, post.slug)
    write(folder, post.title, post.description)
    for (const file of readdirSync(post.folder)) {
      if (/\.(webp|png|jpg|gif)$/.test(file)) cpSync(join(post.folder, file), join(folder, file))
    }
    for (const author of post.authors) pictures.add(author.picture)
  }
  mkdirSync(join(out, 'authors'), { recursive: true })
  for (const picture of pictures) cpSync(picture, join(out, 'authors', picture.split(/[\\/]/).pop()))
  return {
    files: ['news/index.html', ...posts.map(({ slug }) => `news/${slug}/index.html`)],
    posts: new Map(posts.map((post) => [`news/${post.slug}/index.html`, post])),
  }
}
