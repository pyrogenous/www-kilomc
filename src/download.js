// Download page (pages/Download.jsx): suggests a build and shows details of the latest GitHub release.
// If GitHub cannot be reached, the static links on the page still point to the latest release.
const files = [...document.querySelectorAll('[data-file]')]
const box = document.querySelector('[data-suggested]')
const button = box.querySelector('a')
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

async function suggest() {
  const file = await detectFile()
  const link = files.find((item) => item.dataset.file === file)
  if (!link || started) return
  button.href = link.href
  const icon = link.closest('[data-system]').querySelector('svg').cloneNode(true)
  icon.setAttribute('class', 'size-4 shrink-0')
  button.replaceChildren(icon, `Download for ${link.dataset.name}`)
  box.hidden = false
}

async function showRelease() {
  const response = await fetch('https://api.github.com/repos/pyrogenous/kilocore/releases/latest', {
    headers: { accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  const release = await response.json()

  const date = new Date(release.published_at).toLocaleDateString('en', { dateStyle: 'long' })
  document.querySelector('[data-version]').textContent = `${release.tag_name}, released ${date}`
  document.querySelector('[data-notes]').href = release.html_url
  for (const { name, size } of release.assets) {
    const label = document.querySelector(`[data-size="${CSS.escape(name)}"]`)
    if (label) label.textContent = `${(size / 1e6).toFixed(1)} MB · `
  }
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

suggest()
showRelease().catch((error) => console.warn('Could not load the latest release:', error))
