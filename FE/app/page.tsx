const highlights = [
  {
    id: "01",
    title: "Ambition feels sacred",
    copy:
      "Gattaca treats striving like something spiritual. It is not just about beating a system; it is about refusing to let a system define the size of a life.",
  },
  {
    id: "02",
    title: "The future is immaculate",
    copy:
      "Every surface is clean, sculptural, and exact. The production design makes the whole film feel like a memory of tomorrow rather than a prediction.",
  },
  {
    id: "03",
    title: "It stays quiet and cuts deep",
    copy:
      "The movie never needs noise to feel intense. Its restraint makes every glance, every confession, and every risk land harder.",
  },
  {
    id: "04",
    title: "Hope wins without sentimentality",
    copy:
      "What lingers is the tension between precision and yearning. The film believes in human will, but it earns that belief scene by scene.",
  },
];

const sequences = [
  {
    label: "Texture",
    title: "Chrome, glass, and candlelight",
    copy:
      "Gattaca looks clinically perfect, yet it never feels sterile. Warm metallic tones and low, elegant light give the world a pulse.",
  },
  {
    label: "Rhythm",
    title: "A score that glows instead of shouts",
    copy:
      "The music lifts the film into something almost devotional. It carries longing, discipline, and ache without ever tipping into excess.",
  },
  {
    label: "Theme",
    title: "Identity beyond a blood sample",
    copy:
      "The central idea remains timeless: measurement can classify a person, but it cannot exhaust what a person is capable of becoming.",
  },
];

const statCards = [
  { value: "1997", label: "Release year" },
  { value: "Retro-future", label: "Visual language" },
  { value: "Human will", label: "Core obsession" },
];

const helixRows = Array.from({ length: 12 }, (_, index) => index);

export default function Home() {
  return (
    <main className="gattaca-shell flex-1">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-20 pt-8 sm:px-10 lg:px-12">
        <header className="mb-14 flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Personal favorite / science fiction / cinema</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/55">
              A one-page tribute built in Next.js
            </p>
          </div>
          <nav className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.28em] text-white/60">
            <a
              href="#reasons"
              className="rounded-full border border-white/10 px-4 py-2 transition hover:border-[var(--gold)] hover:text-white"
            >
              Why It Works
            </a>
            <a
              href="#details"
              className="rounded-full border border-white/10 px-4 py-2 transition hover:border-[var(--gold)] hover:text-white"
            >
              Atmosphere
            </a>
          </nav>
        </header>

        <div className="grid flex-1 items-end gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative max-w-3xl">
            <div className="mb-6 inline-flex">
              <span className="data-pill">Destiny is not data</span>
            </div>
            <h1 className="font-display text-[clamp(4.4rem,15vw,10.5rem)] leading-[0.86] tracking-[0.12em] text-[#fbf4ea] uppercase">
              Gattaca
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[color:var(--muted)] sm:text-xl sm:leading-9">
              Of all the futuristic films I could return to, this is the one
              that feels the most alive: elegant, melancholy, exacting, and
              utterly convinced that a person can outgrow every label placed on
              them.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#reasons"
                className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#101926] transition hover:brightness-110"
              >
                Explore The Obsession
              </a>
              <a
                href="#details"
                className="rounded-full border border-[color:var(--line-strong)] px-6 py-3 text-sm uppercase tracking-[0.22em] text-white/80 transition hover:border-[var(--gold)] hover:text-white"
              >
                See The Moodboard
              </a>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {statCards.map((card, index) => (
                <div
                  key={card.label}
                  className="section-panel reveal-card rounded-[1.6rem] p-5"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <p className="font-display text-3xl text-white">{card.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/55">
                    {card.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="hero-orbit one" />
            <div aria-hidden="true" className="hero-orbit two" />

            <div className="hero-frame rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 text-[0.68rem] uppercase tracking-[0.3em] text-white/55">
                <span>Gene sequence</span>
                <span>Style / will / identity</span>
              </div>

              <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-black/15 p-5 sm:p-6">
                <div className="gene-ladder">
                  {helixRows.map((row) => (
                    <div key={row} className="helix-row">
                      <span className="helix-node" />
                      <span className="helix-rung" />
                      <span className="helix-node" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <article className="signal-card p-5">
                  <p className="eyebrow">Feeling</p>
                  <p className="mt-3 text-xl leading-8 text-white">
                    Precision without emotional coldness.
                  </p>
                </article>
                <article className="signal-card p-5">
                  <p className="eyebrow">Design</p>
                  <p className="mt-3 text-xl leading-8 text-white">
                    A future that still looks expensive and eternal.
                  </p>
                </article>
                <article className="signal-card p-5">
                  <p className="eyebrow">Conflict</p>
                  <p className="mt-3 text-xl leading-8 text-white">
                    Fate on paper, hunger in the bloodstream.
                  </p>
                </article>
                <article className="signal-card p-5">
                  <p className="eyebrow">Legacy</p>
                  <p className="mt-3 text-xl leading-8 text-white">
                    A sci-fi classic that grows more relevant with age.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="reasons"
        className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="max-w-lg lg:sticky lg:top-10 lg:self-start">
            <p className="eyebrow">Why it stays with me</p>
            <h2 className="mt-5 font-display text-5xl leading-tight text-[#fbf4ea] sm:text-6xl">
              Every frame is engineered. Every emotion leaks through anyway.
            </h2>
            <p className="mt-6 text-base leading-8 text-[color:var(--muted)]">
              That contradiction is the whole magic of Gattaca. It is polished
              and controlled on the surface, but underneath it burns with envy,
              ache, love, ambition, and an almost reckless faith in effort.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {highlights.map((item, index) => (
              <article
                key={item.id}
                className="section-panel reveal-card rounded-[2rem] p-7 sm:p-8"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <p className="eyebrow">{item.id}</p>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[color:var(--muted)]">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="details"
        className="mx-auto max-w-7xl px-6 pb-24 pt-6 sm:px-10 lg:px-12"
      >
        <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Atmosphere report</p>
            <h2 className="mt-4 font-display text-5xl leading-tight text-[#fbf4ea] sm:text-6xl">
              The beauty is in the restraint.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-[color:var(--muted)]">
            Gattaca never begs for awe. It earns it through symmetry, silence,
            tailored performances, and a world designed with almost dangerous
            elegance.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="section-panel rounded-[2rem] p-7 sm:p-8">
            <div className="space-y-8">
              {sequences.map((sequence) => (
                <article
                  key={sequence.label}
                  className="border-b border-white/10 pb-8 last:border-b-0 last:pb-0"
                >
                  <p className="eyebrow">{sequence.label}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">
                    {sequence.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
                    {sequence.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="section-panel orbit-map relative rounded-[2rem] p-7 sm:p-8">
              <p className="eyebrow">Emotional orbit</p>
              <div className="mt-8 space-y-4">
                <p className="text-3xl font-semibold text-white">
                  It feels cold from a distance and heartbreakingly human up
                  close.
                </p>
                <p className="max-w-md text-base leading-8 text-[color:var(--muted)]">
                  That is the film&apos;s trick. Its geometry suggests control,
                  but its people are all misaligned, reaching, and trying to be
                  more than their assigned coordinates.
                </p>
              </div>
            </div>

            <div className="gold-gradient rounded-[2rem] p-7 sm:p-8">
              <p className="eyebrow text-white/70">Final note</p>
              <p className="mt-5 font-display text-4xl leading-tight text-[#fff8ef] sm:text-5xl">
                No algorithm can reduce desire into destiny.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-[rgba(255,255,255,0.72)]">
                That is why Gattaca still feels special. It imagines a world
                obsessed with certainty, then leaves the final word with hunger,
                risk, and the stubborn grandeur of trying anyway.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
