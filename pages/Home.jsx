import { Layout } from '../components/Layout.jsx'
import { Button } from '../components/Button.jsx'
import { Compare } from '../components/Compare.jsx'
import { Comparison } from '../components/Comparison.jsx'
import { Console } from '../components/Console.jsx'
import { Features } from '../components/Features.jsx'
import { Milestones } from '../components/Milestones.jsx'

// Recorded from a real run of each server; the times are milliseconds after launch
const vanillaLog = [
  [146, 'Starting net.minecraft.server.Main'],
  [4885, '[13:00:03] [Worker-Main-4/INFO]: Loaded 1866 advancements'],
  [4970, '[13:00:03] [Server thread/INFO]: Starting minecraft server version 26.3'],
  [4971, '[13:00:03] [Server thread/INFO]: Loading properties'],
  [4971, '[13:00:03] [Server thread/INFO]: Generating keypair'],
  [5003, '[13:00:03] [Server thread/INFO]: Starting Minecraft server on *:25565'],
  [5144, '[13:00:03] [Server thread/INFO]: Preparing level "world"'],
  [5314, '[13:00:03] [Server thread/INFO]: Done (0.170s)! For help, type "help"'],
]
const kilocoreLog = [
  [6, '2026-12-30T11:59:43.378186Z  INFO kilocore v0.2.0 listening on 0.0.0.0:25565 (online mode, icon: no) - ready in 1.2 ms'],
]

// Lightning bolts behind the word "fast": position, size, tilt and opacity
const bolts = [
  '-top-5 -left-3 size-7 -rotate-12 opacity-25',
  '-top-7 left-5 size-9 rotate-6 opacity-50',
  '-top-4 -right-6 size-8 rotate-12 opacity-35',
  '-bottom-5 left-0 size-6 rotate-12 opacity-40',
  '-bottom-6 -right-3 size-9 -rotate-6 opacity-20',
]

function Fast() {
  return (
    <span className="relative isolate inline-block">
      {bolts.map((className) => (
        <svg key={className} aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`absolute -z-10 text-pink-500 ${className}`}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
        </svg>
      ))}
      fast
    </span>
  )
}

export function Home() {
  return (
    <Layout path="/">
      <div className="mx-auto grid max-w-7xl items-center gap-12 py-12 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-4">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight">Minecraft networking<br/>stripped to the <span className="bg-linear-to-r from-pink-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-pink-300 dark:to-pink-500">minimum</span>.</h1>
          <p>Kilocore starts in only 14ms* and consumes only 7MB of RAM*.</p>
          <div>
            <Button href="/get/" variant="primary" className="mr-2">
              Downloads
            </Button>
            <Button href="https://docs.kilomc.org/guide/getting-started" variant="secondary" className="mr-2">
              Documentation
            </Button>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Console title="java -jar server.jar nogui" label="Vanilla Minecraft server" lines={vanillaLog} duration={5394} />
          <Console title="kilocore.exe" label="Kilocore" lines={kilocoreLog} duration={14} highlight />
        </div>
      </div>
      <Milestones />
      <section aria-labelledby="fast" className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-6 py-12 lg:grid-cols-[3fr_2fr]">
        {/* First in the markup so the heading comes before the video on small screens */}
        <div className="flex flex-col gap-4 lg:order-last">
          <h2 id="fast" className="text-2xl font-semibold">Built to be <Fast /></h2>
          <p>The flat world is a single chunk, encoded and compressed once, then reused for every player. Nothing is loaded from disk at startup except the config and icon, and there is no garbage collector to pause the server.</p>
        </div>
        {/* TODO: set clip to 'vanilla' once public/videos/vanilla.mp4 and vanilla.webp exist */}
        <Compare left={{ label: 'Vanilla', clip: null }} right={{ label: 'Kilocore', clip: 'kilocore' }} />
      </section>
      <Features />
      <Comparison />
    </Layout>
  )
}
