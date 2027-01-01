// Turns the text of a news post into HTML. The news publisher uses it too, so its preview looks like the page.
import { Marked } from 'marked'

const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
// Web, mail and links within the site. Everything else, such as javascript:, is dropped.
const safeLink = (href) => (/^(https?:|mailto:|\/(?!\/)|#)/i.test(href) ? href : null)
const imageName = /^[a-z0-9][a-z0-9-]*\.(webp|png|jpg|gif)$/

/** `imageUrl` gives the address of an image of the post from its file name */
export function renderMarkdown(text, imageUrl) {
  const marked = new Marked({
    gfm: true,
    renderer: {
      // HTML in a post is shown as text
      html: ({ text }) => escape(text),
      // The title of the page is the only h1
      heading({ tokens, depth }) {
        const level = Math.min(Math.max(depth, 2), 4)
        return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`
      },
      link({ href, tokens }) {
        const label = this.parser.parseInline(tokens)
        const url = safeLink(href)
        return url ? `<a href="${escape(url)}">${label}</a>` : label
      },
      // Only images that belong to the post. The title, if any, is shown below.
      image({ href, title, text }) {
        if (!imageName.test(href)) return escape(text)
        const image = `<img src="${escape(imageUrl(href))}" alt="${escape(text)}" loading="lazy">`
        return title ? `<span class="figure">${image}<small>${escape(title)}</small></span>` : image
      },
    },
  })
  return marked.parse(text)
}
