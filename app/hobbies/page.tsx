import type { Metadata } from "next"
import { Mountain } from "lucide-react"
import PageShell from "../components/PageShell"
import PageHeader from "../components/PageHeader"
import Reveal from "../components/Reveal"

export const metadata: Metadata = {
  title: "Hobbies",
  description:
    "Walks, trails and long evenings in Valve games. What Dobos Denis-Mihai does when the editor is closed.",
}

const games = [
  {
    name: "Deadlock",
    kind: "Hero shooter meets MOBA",
    logo: "/deadlock-logo.png",
    /* The Deadlock mark is cream on dark, so it carries in both themes as-is. */
    logoClass: "",
    rank: "Eternus",
    rankLabel: "Peak rank",
    body: "Three lanes since the map rework, souls to farm, and a shop where reading the enemy build beats a fixed item order. Getting to Eternus meant treating every lane as a matchup to solve.",
    notes: [
      "Matchups over hero loyalty",
      "Item timings decide the mid game",
      "No subranks up here, standings move daily",
    ],
  },
  {
    name: "Counter-Strike",
    kind: "Tactical 5v5",
    logo: "/cs2-logo.png",
    /* The Counter-Strike wordmark is near-black, so it needs flipping on dark. */
    logoClass: "dark:invert",
    rank: "Level 10",
    rankLabel: "FACEIT",
    body: "The one I am hardest on myself in. Nothing punishes bad habits as precisely: a sloppy peek, wasted utility, a buy you could not afford. Level 10 came from aim and reads, not memorised setups.",
    notes: ["Aim and game sense first", "FACEIT over matchmaking", "Mirage until the end of time"],
  },
]

const smaller = [
  "Walking with no destination",
  "Photographing things I pass",
  "Cooking badly, improving slowly",
  "Reading about how things are built",
  "Late-night music rabbit holes",
  "Fixing other people's computers",
]

export default function Hobbies() {
  return (
    <PageShell>
      <PageHeader
        title="What I do when the editor is closed"
        lede="Two things fill most of the gaps: being outside with no particular plan, and Valve games with a lot of plan."
      />

      {/* Outdoors: two photos at different scales with the copy wedged between them. */}
      <section className="container">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            {/* TODO: swap for a real photo, 1000x1400. */}
            <img
              src="https://picsum.photos/seed/denis-ridge-walk/1000/1400"
              alt="A path climbing through trees"
              width={1000}
              height={1400}
              className="aspect-[5/7] w-full rounded-2xl border border-border object-cover"
            />
          </Reveal>

          <Reveal delay={1} className="lg:col-span-7 lg:pt-16">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-accent">
              <Mountain className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-4xl font-semibold tracking-tightest md:text-5xl">
              Outings and long walks
            </h2>
            <div className="mt-6 space-y-5">
              <p className="max-w-prose text-lg leading-relaxed text-subtle">
                The best fix for a problem I have been staring at all afternoon is usually
                to leave the room. Forests around Iași, a trail I have not taken before, a
                trip out of the city with friends when the weather cooperates.
              </p>
              <p className="max-w-prose text-lg leading-relaxed text-subtle">
                No fitness tracking, no route planning. Walk until it gets interesting,
                then walk a bit further. Half the bugs I have fixed were solved somewhere
                between the trailhead and the way back.
              </p>
            </div>

            {/* TODO: swap for a real photo, 1600x900. */}
            <img
              src="https://picsum.photos/seed/denis-late-afternoon-field/1600/900"
              alt="Open field in late afternoon light"
              width={1600}
              height={900}
              loading="lazy"
              className="mt-10 aspect-[16/9] w-full rounded-2xl border border-border object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Games: two panels, tinted differently so they read as a pair, not a list. */}
      <section className="container py-20 md:py-28">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tightest md:text-5xl">
            Two Valve games, played to climb
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {games.map((game, i) => (
            <Reveal key={game.name} delay={i + 1}>
              {/* At rest the card is just the logo. Hover or keyboard focus blurs it
                  back and slides the detail up from the bottom edge. Below md there
                  is no hover to speak of, so everything simply stacks and stays put. */}
              <article
                tabIndex={0}
                className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-raised transition-colors duration-300 hover:border-accent focus-within:border-accent md:block md:min-h-[460px]"
              >
                <div className="grid flex-1 place-items-center px-10 py-14 transition duration-500 ease-out md:absolute md:inset-0 md:px-16 md:group-hover:scale-[1.04] md:group-hover:opacity-25 md:group-hover:blur-[10px] md:group-focus-within:scale-[1.04] md:group-focus-within:opacity-25 md:group-focus-within:blur-[10px]">
                  <img
                    src={game.logo}
                    alt={game.name}
                    className={`max-h-28 w-auto max-w-[62%] object-contain md:max-h-40 ${game.logoClass}`}
                  />
                </div>

                <div className="border-t border-border p-8 md:absolute md:inset-0 md:flex md:translate-y-full md:flex-col md:justify-end md:border-0 md:bg-gradient-to-t md:from-surface md:via-surface/95 md:to-surface/40 md:p-10 md:opacity-0 md:transition md:duration-500 md:ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
                  <p className="font-mono text-sm text-subtle">{game.kind}</p>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="text-3xl font-semibold tracking-tightest md:text-4xl">
                      {game.name}
                    </h3>
                    <p className="text-right">
                      <span className="block font-mono text-xs text-subtle">{game.rankLabel}</span>
                      <span className="block text-2xl font-semibold tracking-tight text-accent">
                        {game.rank}
                      </span>
                    </p>
                  </div>

                  <p className="mt-5 max-w-prose leading-relaxed text-subtle">{game.body}</p>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {game.notes.map((note) => (
                      <li
                        key={note}
                        className="rounded-full border border-border bg-background/60 px-4 py-1.5 font-mono text-xs text-subtle"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Everything else, kept short on purpose. */}
      <section className="container pb-8">
        <div className="grid gap-8 border-t border-border pt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
          <h2 className="text-2xl font-medium tracking-tight">Smaller things</h2>
          <ul className="flex flex-wrap gap-2.5">
            {smaller.map((item, i) => (
              <Reveal as="li" key={item} delay={i}>
                <span className="inline-block rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-subtle">
                  {item}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  )
}
