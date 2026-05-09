const navLinks = [
  { label: "Universe", href: "#universe" },
  { label: "Formats", href: "#formats" },
  { label: "AI Lab", href: "#ai-lab" },
  { label: "Coming Soon", href: "#coming-soon" },
  { label: "Contact", href: "#contact" },
];

const universeCards = [
  {
    title: "AI Media",
    icon: "▲",
  },
  {
    title: "Expert Shows",
    icon: "◈",
  },
  {
    title: "Creator Systems",
    icon: "⬡",
  },
  {
    title: "Automation Labs",
    icon: "◎",
  },
  {
    title: "Multilingual Knowledge",
    icon: "◇",
  },
  {
    title: "Synthetic Content Infrastructure",
    icon: "▣",
  },
];

const formatCards = [
  "AI Reality Show",
  "Expert Arena",
  "Creator Factory",
  "AI Handbook",
  "Synthetic Media Lab",
  "Global Knowledge Channels",
];

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* ── Navigation ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 border-b border-white/[0.05] backdrop-blur-xl bg-black/60">
        <a
          href="#hero"
          className="text-base font-semibold tracking-[0.4em] text-white hover:text-white/70 transition-colors duration-300"
        >
          MULTI
        </a>
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs tracking-[0.25em] text-white/40 hover:text-white/80 transition-colors duration-300 uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 md:hidden">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 blink" />
          <span className="text-xs tracking-[0.3em] text-white/30">MULTI</span>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="hero-bg relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
      >
        {/* Grid overlay */}
        <div className="hero-grid absolute inset-0 opacity-[0.035]" />

        {/* Radial vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, #000000 100%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-7 max-w-5xl mx-auto">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-[10px] tracking-[0.4em] text-white/35 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 blink" />
            Private Preparation
          </div>

          {/* Wordmark */}
          <h1 className="text-[5.5rem] sm:text-[8.5rem] lg:text-[12rem] font-bold tracking-[0.18em] leading-none text-gradient-multi hero-glow select-none">
            MULTI
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl lg:text-2xl font-light text-white/55 tracking-wide max-w-2xl leading-relaxed">
            A future AI media universe for digital worlds, expert formats and
            intelligent content systems.
          </p>

          {/* Body paragraph */}
          <p className="text-sm sm:text-base text-white/30 max-w-xl leading-relaxed">
            MULTI is being built as a premium AI-native platform for media
            concepts, creator systems, expert shows, multilingual content and
            digital production experiments.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#coming-soon"
              className="px-9 py-3.5 rounded-full border border-white/[0.1] bg-white/[0.04] text-xs tracking-[0.25em] text-white/60 hover:bg-white/[0.08] hover:border-white/[0.18] hover:text-white/90 transition-all duration-400 uppercase"
            >
              Coming Soon
            </a>
            <a
              href="#universe"
              className="px-9 py-3.5 rounded-full border border-blue-500/25 bg-blue-500/[0.06] text-xs tracking-[0.25em] text-blue-300/70 hover:bg-blue-500/[0.12] hover:border-blue-400/45 hover:text-blue-200 transition-all duration-400 uppercase"
            >
              Explore Vision
            </a>
          </div>
        </div>

        {/* Scroll line */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0 opacity-15">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/60 to-transparent" />
        </div>
      </section>

      {/* ── Universe ───────────────────────────────────────────────── */}
      <section id="universe" className="py-36 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-[10px] tracking-[0.5em] text-blue-400/50 uppercase block mb-5">
              Universe
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.04em] text-white/85 leading-tight">
              One universe.{" "}
              <span className="text-white/45">Multiple intelligent worlds.</span>
            </h2>
            <div className="mt-6 mx-auto w-12 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {universeCards.map((card) => (
              <div
                key={card.title}
                className="group relative p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-blue-500/20 hover:bg-blue-500/[0.025] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-blue-600/[0.04] blur-2xl pointer-events-none" />
                <span className="block text-xl text-white/15 mb-5 group-hover:text-blue-400/30 transition-colors duration-500">
                  {card.icon}
                </span>
                <h3 className="text-xs font-medium tracking-[0.25em] text-white/55 group-hover:text-white/85 transition-colors duration-400 uppercase leading-relaxed">
                  {card.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formats ────────────────────────────────────────────────── */}
      <section
        id="formats"
        className="py-36 px-6 border-t border-white/[0.04]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-[10px] tracking-[0.5em] text-violet-400/50 uppercase block mb-5">
              Formats
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.04em] text-white/85 leading-tight">
              Formats in preparation
            </h2>
            <div className="mt-6 mx-auto w-12 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {formatCards.map((card, i) => (
              <div
                key={card}
                className="group relative p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-violet-500/20 hover:bg-violet-500/[0.02] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-violet-600/[0.05] blur-2xl pointer-events-none" />
                <span className="block text-[10px] tracking-[0.4em] text-white/18 mb-5 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xs font-medium tracking-[0.25em] text-white/55 group-hover:text-white/85 transition-colors duration-400 uppercase leading-relaxed">
                  {card}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Lab ─────────────────────────────────────────────────── */}
      <section
        id="ai-lab"
        className="py-36 px-6 border-t border-white/[0.04]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="relative p-12 sm:p-16 lg:p-20 rounded-3xl border border-white/[0.06] overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)",
            }}
          >
            {/* Ambient orbs */}
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-600/[0.08] blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-violet-600/[0.08] blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <span className="text-[10px] tracking-[0.5em] text-blue-400/55 uppercase block mb-6">
                AI Lab
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.03em] text-white/88 mb-9 leading-snug max-w-lg">
                Built for experimentation
              </h2>
              <p className="text-base sm:text-lg text-white/38 leading-relaxed max-w-2xl">
                MULTI will explore practical AI workflows, content systems,
                digital characters, automation, translation, localization, show
                formats and global media production.
              </p>

              {/* Decorative tags */}
              <div className="flex flex-wrap gap-2 mt-10">
                {[
                  "AI Workflows",
                  "Content Systems",
                  "Digital Characters",
                  "Automation",
                  "Translation",
                  "Localization",
                  "Show Formats",
                  "Global Media",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/[0.07] bg-white/[0.03] text-[9px] tracking-[0.25em] text-white/30 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Coming Soon ────────────────────────────────────────────── */}
      <section
        id="coming-soon"
        className="py-36 px-6 border-t border-white/[0.04]"
      >
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[10px] tracking-[0.5em] text-white/25 uppercase block mb-6">
            Coming Soon
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[0.06em] text-white/80 mb-20">
            Coming soon
          </h2>

          <div className="relative mb-14">
            {/* Glow behind domain */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(60,70,255,0.12) 0%, transparent 70%)",
              }}
            />
            <p className="relative text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gradient-multi domain-glow leading-tight">
              multivers-ai.ai
            </p>
          </div>

          <p className="text-sm text-white/30 max-w-md mx-auto leading-relaxed tracking-wide">
            A new AI media and digital universe is currently in private
            preparation.
          </p>

          {/* Pulsing signal indicator */}
          <div className="mt-14 flex items-center justify-center gap-3">
            <div className="w-px h-6 bg-gradient-to-b from-transparent to-white/10" />
            <div className="w-2 h-2 rounded-full border border-blue-500/40 bg-blue-500/15 blink" />
            <div className="w-px h-6 bg-gradient-to-b from-white/10 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer
        id="contact"
        className="border-t border-white/[0.05] py-12 px-8"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="text-sm font-semibold tracking-[0.4em] text-white/25">
            MULTI
          </span>
          <div className="text-center">
            <p className="text-xs text-white/20 tracking-[0.3em] uppercase">
              MULTI © 2026
            </p>
            <p className="text-[10px] text-white/12 tracking-[0.25em] mt-1 uppercase">
              AI media universe in preparation.
            </p>
          </div>
          <span className="text-[10px] text-white/15 tracking-[0.3em] uppercase">
            multivers-ai.ai
          </span>
        </div>
      </footer>

    </div>
  );
}
