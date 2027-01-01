import { loadPosts } from '../news.js'
import { Layout } from '../components/Layout.jsx'
import { renderMarkdown } from '../src/markdown.js'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current'
const muted = 'text-neutral-600 dark:text-neutral-400'
const date = (iso) => new Date(iso).toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' })
const url = (slug, file = '') => `/news/${slug}/${file}`

function Published({ post }) {
  return post.published ? <time dateTime={post.published}>{date(post.published)}</time> : <span>Draft</span>
}

/** Pictures on top of each other, then the names. `links` is false inside another link. */
function Authors({ authors, links = false }) {
  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {authors.map(({ login, name }) => {
        const author = (
          <>
            <img src={`/news/authors/${login}.webp`} alt="" width="24" height="24" className="size-6 rounded-full bg-neutral-200 dark:bg-neutral-800" />
            {name}
          </>
        )
        const classes = 'flex items-center gap-2'
        return links ? (
          <a key={login} href={`https://github.com/${login}`} className={`${classes} rounded-sm transition-colors hover:text-pink-600 dark:hover:text-pink-400 ${focus}`}>
            {author}
          </a>
        ) : (
          <span key={login} className={classes}>{author}</span>
        )
      })}
    </span>
  )
}

function Card({ post, first }) {
  const { slug, title, description, cover, coverAlt, authors } = post
  return (
    <li className={first ? 'md:col-span-2 lg:col-span-3' : ''}>
      <a
        href={url(slug)}
        className={`group flex h-full flex-col overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900 ${first ? 'lg:grid lg:grid-cols-[3fr_2fr]' : ''} ${focus}`}
      >
        <div className="aspect-video overflow-hidden">
          <img
            src={url(slug, cover)}
            alt={coverAlt}
            loading={first ? undefined : 'lazy'}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </div>
        <div className={`flex grow flex-col gap-3 p-6 ${first ? 'lg:justify-center lg:p-8' : ''}`}>
          <p className={`text-sm ${muted}`}><Published post={post} /></p>
          <h2 className={`font-semibold text-balance ${first ? 'text-2xl' : 'text-lg'}`}>{title}</h2>
          <p className={`text-sm ${muted}`}>{description}</p>
          <div className={`text-sm ${first ? 'mt-3' : 'mt-auto pt-3'}`}><Authors authors={authors} /></div>
        </div>
      </a>
    </li>
  )
}

export function News() {
  const posts = loadPosts()
  return (
    <Layout path="/news/">
      <div className="mb-10 space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">News</h1>
        <p>Releases, progress and stories from the people who make Kilocore.</p>
      </div>
      {posts.length ? (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Card key={post.slug} post={post} first={index === 0} />
          ))}
        </ul>
      ) : (
        <p className={muted}>There is no news yet.</p>
      )}
    </Layout>
  )
}

export function Post({ slug }) {
  const post = loadPosts().find((candidate) => candidate.slug === slug)
  if (!post) throw new Error(`No news post ${slug}`)
  return (
    <Layout path="/news/">
      <article className="mx-auto max-w-3xl">
        <header className="space-y-4">
          <p className={`text-sm ${muted}`}>
            <a href="/news/" className={`rounded-sm underline underline-offset-4 hover:text-pink-600 dark:hover:text-pink-400 ${focus}`}>News</a>
            {' · '}
            <Published post={post} />
            {post.updated && <> · updated <time dateTime={post.updated}>{date(post.updated)}</time></>}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance">{post.title}</h1>
          <p className="text-lg">{post.description}</p>
          <div className="text-sm"><Authors authors={post.authors} links /></div>
        </header>
        <img src={url(slug, post.cover)} alt={post.coverAlt} className="my-8 aspect-video w-full rounded-lg object-cover" />
        <div className="post" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body, (file) => url(slug, file)) }} />
      </article>
    </Layout>
  )
}
