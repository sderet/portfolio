import Link from "next/link";

export type Lang = "en" | "fr";

const dict = {
  en: {
    projects: "Projects",
    items: [
      {
        title: "Learn2Slither",
        href: "https://sderet.github.io/learn2slither-web/",
        description:
          "A machine-learning project, using AI (Q-learning) to teach a Snake to play the game by itself. Watch it learn, play with it, or train a lot of them at once, in the browser.",
      },
    ],
  },
  fr: {
    projects: "Projets",
    items: [
      {
        title: "Learn2Slither",
        href: "https://sderet.github.io/learn2slither-web/fr/",
        description:
          "Un projet de machine learning, qui utilise l’IA (Q-learning) pour apprendre à un serpent à jouer tout seul à Snake. Regardez-le apprendre, jouez avec, ou entraînez-en plusieurs à la fois, dans le navigateur.",
      },
    ],
  },
} satisfies Record<Lang, unknown>;

const linkClass =
  "underline decoration-rule underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:text-ink";

function LangSwitcher({ lang }: { lang: Lang }) {
  return (
    <nav className="shrink-0 text-sm text-muted">
      <span>
        {lang === "en" ? (
          <strong className="font-medium text-ink">en</strong>
        ) : (
          <Link hrefLang="en" lang="en" title="Read this page in English" className={linkClass} href="/">
            en
          </Link>
        )}
      </span>
      <span>
        {" · "}
        {lang === "fr" ? (
          <strong className="font-medium text-ink">fr</strong>
        ) : (
          <Link hrefLang="fr" lang="fr" title="Lire cette page en français" className={linkClass} href="/fr/">
            fr
          </Link>
        )}
      </span>
    </nav>
  );
}

// A small static snake on a grid, drawn in the Learn2Slither board colors.
function SnakeFigure() {
  const n = 10;
  const body: [number, number][] = [
    [2, 6],
    [3, 6],
    [4, 6],
    [4, 5],
    [4, 4],
    [5, 4],
  ];
  const [hx, hy] = body[body.length - 1];
  return (
    <svg
      viewBox={`0 0 ${n} ${n}`}
      className="aspect-square w-full rounded-sm border border-muted bg-board-bg"
      aria-hidden="true"
    >
      {Array.from({ length: n - 1 }, (_, i) => (
        <g key={i} stroke="var(--board-grid)" strokeWidth={0.04}>
          <line x1={i + 1} y1={0} x2={i + 1} y2={n} />
          <line x1={0} y1={i + 1} x2={n} y2={i + 1} />
        </g>
      ))}
      {body.slice(0, -1).map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x + 0.08}
          y={y + 0.08}
          width={0.84}
          height={0.84}
          rx={0.18}
          fill="var(--board-body)"
        />
      ))}
      <rect
        x={hx + 0.08}
        y={hy + 0.08}
        width={0.84}
        height={0.84}
        rx={0.18}
        fill="var(--board-head)"
      />
      <circle cx={7.5} cy={4.5} r={0.32} fill="var(--board-green)" />
      <circle cx={2.5} cy={2.5} r={0.32} fill="var(--board-red)" />
      <circle cx={7.5} cy={7.5} r={0.32} fill="var(--board-green)" />
    </svg>
  );
}

export default function Home({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-5 sm:px-6">
      <header className="flex items-start justify-between gap-4 border-b border-rule pb-4">
        <h1 className="text-3xl font-semibold tracking-tight">Sacha DERET</h1>
        <LangSwitcher lang={lang} />
      </header>

      <h2 className="text-sm font-semibold tracking-wide text-ink [font-variant-caps:all-small-caps]">
        {t.projects}
      </h2>

      <div className="grid gap-4 lg:grid-cols-2">
        {t.items.map((p, i) => (
          <a
            key={p.href}
            href={p.href}
            className="group grid gap-4 rounded-sm bg-paper-2 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:bg-paper-3 sm:grid-cols-[minmax(0,1fr)_160px]"
          >
            <section>
              <h3 className="mb-3 flex items-baseline gap-2 text-base font-semibold tracking-wide">
                <span className="tabular-nums">{i + 1}.</span>
                <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                  {p.title}
                </span>
              </h3>
              <p className="text-[15px] leading-relaxed">{p.description}</p>
            </section>
            <figure className="w-full max-w-[220px] sm:max-w-none">
              <SnakeFigure />
              <figcaption className="mt-2 text-[13px] italic text-muted">
                sderet.github.io
              </figcaption>
            </figure>
          </a>
        ))}
      </div>
    </main>
  );
}
