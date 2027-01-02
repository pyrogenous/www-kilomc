import { loadBenchmarks } from '../benchmarks.js'
import { Layout } from '../components/Layout.jsx'
import { Button } from '../components/Button.jsx'
import { Compare } from '../components/Compare.jsx'
import { Comparison } from '../components/Comparison.jsx'
import { Console } from '../components/Console.jsx'
import { Features } from '../components/Features.jsx'
import { Milestones } from '../components/Milestones.jsx'
import { Vanilla } from '../components/Vanilla.jsx'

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
  [6, '2027-01-02T15:40:51.449206Z  INFO kilocore v1.0.0-alpha.4 listening on 127.0.0.1:25599 (offline mode, icon: no) - ready in 2.1 ms'],
]

// From the newest published benchmark. The description in index.html repeats them.
const { startup } = loadBenchmarks()[0]
const readyMs = Math.round(startup.readyMs)
const idleMB = Math.round(startup.idleMiB * 1.048576)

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
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-2 rounded-lg  bg-neutral-500/10 px-4 py-3 text-center text-sm  dark:bg-neutral-400/10">
        <img src="/euf.webp" alt="EU flag" className="h-4 w-auto" />
        <p className="font-semibold">To EU visitors:</p>
        <p>This site might contain AI modified and/or AI generated content.</p>
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 py-12 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-4">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight">Minecraft networking<br/>stripped to the <span className="bg-linear-to-r from-pink-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-pink-300 dark:to-pink-500">minimum</span>.</h1>
          <p>Kilocore starts in only {readyMs}ms* and consumes only {idleMB}MB of RAM*.</p>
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
          <Console title="kilocore.exe" label="Kilocore" lines={kilocoreLog} duration={readyMs} highlight />
        </div>
      </div>
      <section aria-labelledby="fast" className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-6 py-12 lg:grid-cols-[3fr_2fr]">
        {/* First in the markup so the heading comes before the video on small screens */}
        <div className="flex flex-col gap-4 lg:order-last">
          <p className="flex gap-3 font-mono text-sm text-neutral-600 dark:text-neutral-400">
            <s>forked</s>
            <s>patched</s>
            <strong className="font-medium text-pink-600 dark:text-pink-400">rewritten</strong>
          </p>
          <h2 id="fast" className="text-2xl font-semibold">Completely rewritten to be <Fast /></h2>
          <p>Kilocore is not a modified Minecraft server, and none of Mojang's code is in it. The network protocol, the land, the light and the rules are written again from nothing: over 20,000 lines of Rust.</p>
          <p>That is what makes it fast. Land nobody has changed does not stay in memory for long: each chunk is generated from the seed, compressed once, and the same bytes go to every player. There is no garbage collector to pause the server.</p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Drag the line: the same flight, seen through the code that makes the world.</p>
        </div>
        <Compare clip="kilocore" label="Flight over a world generated by Kilocore" left="The world" right="The code" />
      </section>
      <Features />
      <Vanilla />
      <Comparison />
    </Layout>
  )
}
