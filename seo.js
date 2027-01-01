// Head tags, structured data and sitemap for search engines and link previews.
// Titles and descriptions are written in each HTML file; the rest is derived from them here.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const site = 'https://kilomc.org/'

// Built, but kept out of search results while it is only a placeholder
const unlisted = ['software.html']

/** Address GitHub Pages serves a file at: index.html is /, contribute.html is /contribute, get/index.html is /get/ */
const urlOf = (file) => site + file.replace(/(index)?\.html$/, '')

const organization = {
  '@type': 'Organization',
  '@id': `${site}#organization`,
  name: 'Kilocore',
  url: site,
  logo: `${site}apple-touch-icon.png`,
  sameAs: ['https://github.com/pyrogenous/kilocore', 'https://discord.gg/egHV9D7Ukc', 'https://buymeacoffee.com/kilodev'],
}

// Google reads the site name shown above each result from the WebSite entry on the home page
const website = {
  '@type': 'WebSite',
  '@id': `${site}#website`,
  name: 'Kilocore',
  alternateName: ['Kilo', 'kilomc', 'kilomc.org'],
  url: site,
  publisher: { '@id': organization['@id'] },
}

const breadcrumbs = (name, url) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Kilocore', item: site },
    { '@type': 'ListItem', position: 2, name, item: url },
  ],
})

// For search engines and the cards of links to a post
const article = (post, url, image) => ({
  '@type': 'NewsArticle',
  headline: post.title,
  description: post.description,
  image,
  datePublished: post.published,
  dateModified: post.updated ?? post.published,
  author: post.authors.map(({ login, name }) => ({ '@type': 'Person', name, url: `https://github.com/${login}` })),
  publisher: { '@id': organization['@id'] },
  mainEntityOfPage: url,
})

const unescape = (html) => html.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(code))

/** `posts` has the news post of each page that is one */
export const seo = (pages, posts = new Map()) => ({
  name: 'seo',
  transformIndexHtml: {
    order: 'post',
    handler(html, { path }) {
      const file = path.slice(1)
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
      if (unlisted.includes(file)) return [meta({ name: 'robots', content: 'noindex' })]

      const title = unescape(html.match(/<title>(.*?)<\/title>/)?.[1] ?? '')
      const description = unescape(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '')
      if (!title || !description) throw new Error(`${file} needs a <title> and a description`)
      const url = urlOf(file)
      const post = posts.get(file)
      const image = post ? url + post.cover : `${site}og.png`
      const graph = url === site ? [website, organization] : [breadcrumbs(title, url)]
      if (post) graph.push(organization, article(post, url, image))

      return [
        { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
        meta({ property: 'og:type', content: post ? 'article' : 'website' }),
        meta({ property: 'og:site_name', content: 'Kilocore' }),
        meta({ property: 'og:title', content: title }),
        meta({ property: 'og:description', content: description }),
        meta({ property: 'og:url', content: url }),
        meta({ property: 'og:image', content: image }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
          injectTo: 'head',
        },
      ]
    },
  },
  generateBundle() {
    // Link previews need an address that stays the same, without the hash Vite adds
    for (const [file, { folder, cover }] of posts) {
      this.emitFile({ type: 'asset', fileName: file.replace('index.html', cover), source: readFileSync(join(folder, cover)) })
    }
    const urls = pages.filter((page) => !unlisted.includes(page)).map((page) => `  <url><loc>${urlOf(page)}</loc></url>`)
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
    })
  },
})
