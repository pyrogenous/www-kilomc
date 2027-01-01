// Download page (pages/Download.jsx): suggests a build and shows details of the chosen GitHub release.
// The Stable tab has the newest release, the Nightly tab the newest pre-release (v1.2.0-beta.1).
// If GitHub cannot be reached, the static links on the page still point to the latest stable release.
const repo = 'https://github.com/pyrogenous/kilocore'
const files = [...document.querySelectorAll('[data-file]')]
const box = document.querySelector('[data-suggested]')
const button = box.querySelector('a')
const version = document.querySelector('[data-version]')
const notes = document.querySelector('[data-notes]')
const tabs = [...document.querySelectorAll('[data-tab]')]
const builds = document.querySelector('[data-builds]')
// Everything that names the release: the links to files and the commands
const links = [...builds.querySelectorAll('a')].map((element) => [element, element.href])
const commands = [...builds.querySelectorAll('pre code')].map((element) => [element, element.textContent])
// The semver codes for versions that are not finished
const stages = { alpha: 'alpha', beta: 'beta', rc: 'release candidate' }

let releases // undefined while loading, null when GitHub did not answer
let tab = 'stable'
let suggested = null
let started = false

async function detectFile() {
  const ua = navigator.userAgent
  if (/Android|iPhone|iPad|CrOS/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1)) return null
  if (/Windows/.test(ua)) return 'kilocore-x86_64-pc-windows-msvc.exe'
  if (/Mac/.test(ua)) {
    // Browsers report every Mac as Intel; only Chromium tells the real architecture
    const hints = await navigator.userAgentData?.getHighEntropyValues(['architecture']).catch(() => null)
    return hints?.architecture === 'x86' ? 'kilocore-x86_64-apple-darwin' : 'kilocore-aarch64-apple-darwin'
  }
  if (/Linux/.test(ua)) return /aarch64|arm/i.test(ua) ? 'kilocore-aarch64-unknown-linux-musl' : 'kilocore-x86_64-unknown-linux-musl'
  return null
}

/** The numbers of a tag and whether it is a pre-release: v1.2.0-beta.1 is [1, 2, 0] and beta */
function parse(tag) {
  const [, core, stage] = tag.match(/^v?(\d+\.\d+\.\d+)(?:-([a-z]+))?/i) ?? [, '0.0.0']
  return { numbers: core.split('.').map(Number), stage }
}

/** Whether pre-release `tag` leads to something newer than the stable release */
function isAhead(tag, stable) {
  if (!stable) return true
  const [next, current] = [parse(tag).numbers, parse(stable.tag_name).numbers]
  const index = next.findIndex((number, i) => number !== current[i])
  return index >= 0 && next[index] > current[index]
}

function releaseFor(name) {
  const stable = releases?.find((release) => !release.prerelease)
  if (name === 'stable') return stable
  return releases?.find((release) => release.prerelease && isAhead(release.tag_name, stable))
}

function suggest() {
  const link = files.find((item) => item.dataset.file === suggested)
  box.hidden = !link || builds.hidden
  if (box.hidden) return
  button.href = link.href
  const icon = link.closest('[data-system]').querySelector('svg').cloneNode(true)
  icon.setAttribute('class', 'size-4 shrink-0')
  button.replaceChildren(icon, `Download for ${link.dataset.name}`)
}

/** Fills the page with the release of the current tab */
function show() {
  const nightly = tab === 'nightly'
  const release = releaseFor(tab)
  for (const item of tabs) {
    const selected = item.dataset.tab === tab
    item.setAttribute('aria-selected', selected)
    item.tabIndex = selected ? 0 : -1
  }
  document.querySelector('[data-nightly]').hidden = !nightly || !release
  document.querySelector('[data-update]').textContent = nightly ? 'kilocore update --pre' : 'kilocore update'

  // Stable files have a fixed address, so they stay while GitHub has not answered. Without a stable release it leads nowhere.
  // The address of a pre-release is only known with its tag.
  builds.hidden = !release && (nightly || Boolean(releases))
  const from = `${repo}/releases/latest/download`
  const to = nightly && release ? `${repo}/releases/download/${encodeURIComponent(release.tag_name)}` : from
  for (const [element, href] of links) element.href = href.replace(from, to)
  for (const [element, text] of commands) element.textContent = text.replaceAll(from, to)

  if (release) {
    const date = new Date(release.published_at).toLocaleDateString('en', { dateStyle: 'long' })
    const stage = stages[parse(release.tag_name).stage]
    version.textContent = `${release.tag_name}${stage ? ` (${stage})` : ''}, released ${date}`
  } else if (!nightly) {
    version.textContent = releases ? 'No stable version right now' : 'Latest release'
  } else if (releases === undefined) {
    version.textContent = 'Looking for a test version'
  } else {
    version.textContent = releases ? 'No test version right now' : 'GitHub did not answer, try again later'
  }
  notes.href = release?.html_url ?? (builds.hidden ? `${repo}/releases` : `${repo}/releases/latest`)
  notes.textContent = builds.hidden ? 'All releases' : 'Release notes'

  for (const label of document.querySelectorAll('[data-size]')) {
    const asset = release?.assets.find(({ name }) => name === label.dataset.size)
    label.textContent = asset ? `${(asset.size / 1e6).toFixed(1)} MB · ` : ''
  }
  if (!started) suggest()
}

function choose(name) {
  tab = name
  started = false
  document.querySelector('[data-next]').hidden = true
  history.replaceState(null, '', name === 'nightly' ? '#nightly' : location.pathname + location.search)
  show()
}

async function loadReleases() {
  const response = await fetch('https://api.github.com/repos/pyrogenous/kilocore/releases?per_page=100', {
    headers: { accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  return response.json()
}

// After a download starts, the main button retries the chosen file and the setup guide link appears
function showRetry(href) {
  started = true
  button.href = href
  button.replaceChildren(document.querySelector('[data-retry]').content.cloneNode(true))
  document.querySelector('[data-next]').hidden = false
  box.hidden = false
}
for (const link of [button, ...files]) {
  // Wait until the browser has followed the link before changing it
  link.addEventListener('click', () => setTimeout(showRetry, 0, link.href))
}

for (const item of tabs) {
  item.addEventListener('click', () => choose(item.dataset.tab))
  item.addEventListener('keydown', ({ key }) => {
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') return
    const other = tabs.find((candidate) => candidate !== item)
    other.focus()
    choose(other.dataset.tab)
  })
}
const readHash = () => (location.hash === '#nightly' ? 'nightly' : 'stable')
addEventListener('hashchange', () => readHash() !== tab && choose(readHash()))

document.querySelector('[data-tabs]').hidden = false
tab = readHash()
show()
detectFile().then((file) => {
  suggested = file
  if (!started) suggest()
})
loadReleases()
  .then((list) => (releases = list))
  .catch((error) => {
    releases = null
    console.warn('Could not load the releases:', error)
  })
  .finally(show)
