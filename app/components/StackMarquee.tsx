import { stack } from "../lib/content"

function Row() {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
      {stack.map((item) => (
        <li
          key={item.slug}
          className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-surface px-5 py-3"
        >
          {/* Simple Icons serves a flat mark per colour, so one image per theme. */}
          <img
            src={`https://cdn.simpleicons.org/${item.slug}/18181b`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="h-[18px] w-[18px] dark:hidden"
          />
          <img
            src={`https://cdn.simpleicons.org/${item.slug}/e4e4e7`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="hidden h-[18px] w-[18px] dark:block"
          />
          <span className="text-sm text-subtle">{item.name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function StackMarquee() {
  return (
    <section className="py-6" aria-label="Tools I work with">
      <div className="container">
        <p className="text-sm text-subtle">Tools I reach for</p>
      </div>

      <div className="marquee-mask mt-6 overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row />
          <Row />
        </div>
      </div>

      {/* The marquee is decorative motion, so the real list stays in the DOM for readers. */}
      <ul className="sr-only">
        {stack.map((item) => (
          <li key={item.slug}>{item.name}</li>
        ))}
      </ul>
    </section>
  )
}
