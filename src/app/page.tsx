import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Stars from "@/components/Stars";
import SpaceBackground from "@/components/SpaceBackground";
import MusicToggle from "@/components/MusicToggle";
import Counter from "@/components/Counter";
import { ArrowUpRight, ChatIcon, CheckIcon, GithubIcon, TelegramIcon, ServiceIcon, XIcon } from "@/components/Icons";
import {
  FOLLOWERS,
  FOLLOWERS_AS_OF,
  GITHUB_URL,
  TELEGRAM_URL,
  X_DM_URL,
  X_URL,
  builds,
  campaigns,
  posts,
  services,
  videos,
} from "@/lib/data";

function SectionHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="reveal mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mono mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-8 bg-accent/60" />
          {kicker}
        </div>
        <h2 className="display max-w-2xl text-3xl font-semibold leading-[1.08] sm:text-4xl md:text-5xl">{title}</h2>
      </div>
      {sub && <p className="max-w-md text-[15px] leading-relaxed text-white/55">{sub}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 md:pb-24 md:pt-44">
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[#ff7ab8]/15 blur-[140px]" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-40 h-[560px] w-[560px] rounded-full bg-[#8b7bff]/20 blur-[150px]" aria-hidden />
      <div className="pointer-events-none absolute left-1/3 top-[420px] h-[300px] w-[300px] rounded-full bg-[#5ef2c4]/10 blur-[120px]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div>
          <div className="rise glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-sm" style={{ ["--delay" as string]: "0s" }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-mint" />
            </span>
            <span className="text-white/75">Open for campaigns & brand deals</span>
          </div>

          <h1 className="rise display mt-6 text-[44px] font-semibold leading-[0.98] sm:text-6xl lg:text-[76px]" style={{ ["--delay" as string]: ".08s" }}>
            I&apos;m Ryukyuu.
            <br />
            <span className="grad-text">Crypto creator</span>
            <br />
            &amp; indie builder.
          </h1>

          <p className="rise mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" style={{ ["--delay" as string]: ".16s" }}>
            I create content on X for crypto and Web3 projects: explainers, campaign posts, quote posts and short product videos, mostly for English, EU and US audiences. I also ship my own onchain apps.
          </p>

          <div className="rise mt-5 flex items-center gap-2 text-sm text-white/55" style={{ ["--delay" as string]: ".2s" }}>
            <span className="mono rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-white/80">@AkiraRyukyu</span>
            <CheckIcon className="h-4 w-4" />
            <span className="italic">&ldquo;if it ain&apos;t hype, I don&apos;t tweet it&rdquo;</span>
          </div>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ ["--delay" as string]: ".26s" }}>
            <a
              href={X_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff7ab8] to-[#a895ff] px-5 py-3.5 text-[15px] font-semibold text-[#0a0610] shadow-[0_10px_40px_-10px_rgba(255,122,184,.55)] transition hover:brightness-110"
            >
              <ChatIcon className="h-4 w-4" />
              Work with me on X
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="glass inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-semibold text-white/90 transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              See my work
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl text-white/80 transition hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram"
              className="glass inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl text-white/80 transition hover:text-white"
            >
              <TelegramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Astronaut */}
        <div className="rise relative mx-auto flex h-[380px] w-full max-w-[420px] items-center justify-center sm:h-[460px] lg:h-[560px]" style={{ ["--delay" as string]: ".2s" }}>
          <div className="absolute h-[78%] w-[78%] rounded-full bg-[radial-gradient(circle,rgba(255,122,184,.28),rgba(139,123,255,.18)_45%,transparent_70%)] blur-2xl" aria-hidden />
          <div className="spin-slow absolute h-[92%] w-[92%] rounded-full border border-dashed border-white/10" aria-hidden>
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgba(255,122,184,.6)]" />
          </div>
          <div className="spin-rev absolute h-[70%] w-[70%] rounded-full border border-white/[0.07]" aria-hidden>
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#6fe3ff] shadow-[0_0_14px_3px_rgba(111,227,255,.6)]" />
          </div>
          <div className="absolute h-[52%] w-[52%] rounded-full border border-white/[0.06] bg-white/[0.015]" aria-hidden />
          <img
            src="/astro.webp"
            alt="Ryukyuu's astronaut character"
            className="floaty relative z-10 h-[82%] w-auto drop-shadow-[0_30px_50px_rgba(0,0,0,.6)]"
          />

          <div className="glass absolute left-0 top-[14%] z-20 hidden items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:flex lg:-left-6">
            <XIcon className="h-4 w-4 text-white/80" />
            <div className="leading-tight">
              <div className="display text-base font-semibold">{(FOLLOWERS / 1000).toFixed(1)}K</div>
              <div className="text-[11px] text-white/50">followers on X</div>
            </div>
          </div>
          <div className="glass absolute bottom-[12%] right-0 z-20 hidden items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:flex lg:-right-4">
            <span className="h-2 w-2 rounded-full bg-mint" />
            <div className="leading-tight">
              <div className="display text-base font-semibold">Daily</div>
              <div className="text-[11px] text-white/50">posts on X</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const names = campaigns.map((c) => c.name);
  const row = [...names, ...names];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-[#05060a]/35 py-5 backdrop-blur-[2px]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {row.map((n, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="display whitespace-nowrap text-lg font-medium text-white/45 sm:text-xl">{n}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  const items = [
    { value: <Counter to={FOLLOWERS} />, label: "Followers on X", note: `as of ${FOLLOWERS_AS_OF}` },
    { value: <>Daily</>, label: "Posting on X", note: "content every day" },
    { value: <Counter to={campaigns.length} suffix="+" />, label: "Projects & campaigns", note: "content created for" },
    { value: <Counter to={builds.length} />, label: "Apps shipped", note: "live on Vercel" },
  ];
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map((it, i) => (
          <div key={i} className="glass card-hover relative overflow-hidden rounded-3xl p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl" />
            <div className="display text-3xl font-semibold sm:text-4xl md:text-[42px]">{it.value}</div>
            <div className="mt-2 text-sm font-medium text-white/80">{it.label}</div>
            <div className="mono mt-1 text-[11px] text-white/40">{it.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
      <SectionHead
        kicker="Campaigns & brands"
        title={<>Campaigns &amp; brands I&apos;ve <span className="grad-text">worked with</span></>}
        sub="Content I've created for crypto and Web3 projects: posts, quote posts, visuals and videos."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((c, i) => (
          <article
            key={c.name}
            className="reveal glass card-hover group flex flex-col overflow-hidden rounded-3xl"
            style={{ transitionDelay: `${(i % 3) * 60}ms` }}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#0a0c12]">
              {c.image && (
                <img src={c.image} alt={`${c.name} campaign visual`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              )}
              {c.video && (
                <video src={c.video} poster={c.poster} muted loop playsInline autoPlay preload="metadata" className="h-full w-full object-cover" />
              )}
              {!c.image && !c.video && (
                <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(255,122,184,.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(139,123,255,.22),transparent_55%)]">
                  <div className="grid-bg absolute inset-0 opacity-60" />
                  <span className="display relative text-3xl font-semibold text-white/85">{c.name}</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0d14] to-transparent" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="display text-xl font-semibold">{c.name}</h3>
                  <div className="mono mt-0.5 text-xs text-white/40">{c.handle}</div>
                </div>
                {c.xUrl && (
                  <a
                    href={c.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${c.name} post on X`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/60 transition hover:border-white/25 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
              <div className="mt-3 inline-flex w-fit rounded-full border border-accent/25 bg-accent/[0.08] px-2.5 py-1 text-[11px] font-medium text-[#ffb3d6]">
                {c.kind}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{c.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Builds() {
  return (
    <section id="builds" className="relative scroll-mt-24 overflow-hidden py-14 md:py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5ef2c4]/[0.05] blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          kicker="Builder side"
          title={<>Things I&apos;ve <span className="grad-text">built</span></>}
          sub="Creator and builder. I vibe code with an AI assistant and ship live apps on Vercel."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {builds.map((b) => (
            <article key={b.name} className="reveal glass card-hover group flex flex-col overflow-hidden rounded-[28px]">
              <div className="relative overflow-hidden border-b border-white/[0.06]">
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-black/30 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="mono ml-3 truncate rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/45">
                    {b.live.replace("https://", "")}
                  </span>
                </div>
                <img src={b.image} alt={`${b.name} live app screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mono text-[11px] uppercase tracking-[0.18em]" style={{ color: b.accent }}>
                  {b.tag}
                </div>
                <h3 className="display mt-2 text-3xl font-semibold">{b.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{b.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {b.stack.map((s) => (
                    <span key={s} className="mono rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/65">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={b.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
                  >
                    Live site <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={b.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-white/25 hover:bg-white/5"
                  >
                    <GithubIcon className="h-4 w-4" /> Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Content() {
  return (
    <section id="content" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
      <SectionHead
        kicker="Content showcase"
        title={<>Posts &amp; videos from <span className="grad-text">my timeline</span></>}
        sub="A few of my posts on X, plus product and campaign videos I've made."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {videos.map((v) => (
          <figure key={v.title} className="reveal glass card-hover overflow-hidden rounded-3xl">
            <video src={v.src} poster={v.poster} controls playsInline preload="none" className="aspect-video w-full bg-black object-cover" />
            <figcaption className="p-5">
              <div className="display text-lg font-semibold">{v.title}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{v.sub}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <a
            key={p.id}
            href={`https://x.com/AkiraRyukyu/status/${p.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal glass card-hover group flex flex-col rounded-3xl p-5"
          >
            <div className="flex items-center gap-3">
              <img src="/astro.webp" alt="" className="h-10 w-auto" />
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1 text-sm font-semibold">
                  Ryukyuu <CheckIcon className="h-4 w-4" />
                </div>
                <div className="text-xs text-white/45">@AkiraRyukyu</div>
              </div>
              <XIcon className="ml-auto h-4 w-4 text-white/40 transition group-hover:text-white" />
            </div>
            <div className="mono mt-4 text-[11px] uppercase tracking-[0.16em] text-accent/90">
              {p.label} · {p.media}
            </div>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/80">&ldquo;{p.text}&rdquo;</p>
            <div className="mt-4 flex items-center gap-4 border-t border-white/[0.06] pt-3 text-xs text-white/50">
              <span><b className="font-semibold text-white/80">{p.views}</b> views</span>
              <span><b className="font-semibold text-white/80">{p.likes}</b> likes</span>
              <span><b className="font-semibold text-white/80">{p.replies}</b> replies</span>
              <span className="ml-auto inline-flex items-center gap-1 text-white/60 group-hover:text-white">
                View <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
      <p className="mono mt-4 text-[11px] text-white/35">Post stats as shown on X on {FOLLOWERS_AS_OF}.</p>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
      <SectionHead
        kicker="What I do"
        title={<>What I do for <span className="grad-text">projects</span></>}
        sub="Brief in, on-brief content out. First person, casual and human, made for timelines that scroll fast."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <div key={s.title} className="reveal glass card-hover relative overflow-hidden rounded-3xl p-6">
            <div className="mono absolute right-5 top-5 text-xs text-white/25">0{i + 1}</div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/20 to-accent2/20 text-[#ffb3d6]">
              <ServiceIcon name={s.icon} />
            </div>
            <h3 className="display mt-5 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="reveal glass mt-4 grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-3">
        {[
          ["Audience", "Mostly English-speaking crypto audiences across the EU and US."],
          ["Topics", "Onchain games, AI agents, airdrops, trading campaigns, perps and trending crypto topics."],
          ["Style", "First-person explainers, quote posts and hot takes that spark conversation."],
        ].map(([t, d]) => (
          <div key={t}>
            <div className="mono text-[11px] uppercase tracking-[0.2em] text-white/40">{t}</div>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
      <div className="reveal noise relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1a0f22] via-[#0d0b18] to-[#0a1220] px-6 py-12 sm:px-12 md:py-16">
        <Stars count={40} />
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/25 blur-[110px]" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-accent2/25 blur-[110px]" aria-hidden />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mono mb-3 text-xs uppercase tracking-[0.22em] text-accent">Contact</div>
            <h2 className="display text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
              Got a launch, campaign <br className="hidden sm:block" />
              or <span className="grad-text">collab</span> coming up?
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
              Send me a DM on X with your brief. I&apos;ll get back to you with ideas for posts, visuals or a video.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={X_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-[15px] font-semibold text-black transition hover:bg-white/90"
              >
                <ChatIcon className="h-4 w-4" /> DM me on X
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-semibold text-white/90 transition hover:bg-white/[0.06]"
              >
                <XIcon className="h-4 w-4" /> @AkiraRyukyu
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-semibold text-white/90 transition hover:bg-white/[0.06]"
              >
                <TelegramIcon className="h-4 w-4" /> Message on Telegram
              </a>
            </div>
          </div>
          <div className="relative mx-auto hidden h-[300px] w-full items-center justify-center md:flex">
            <div className="spin-slow absolute h-[260px] w-[260px] rounded-full border border-dashed border-white/10" aria-hidden />
            <img src="/astro.webp" alt="" className="floaty relative h-[280px] w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pb-16 sm:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-white/45 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <img src="/astro.webp" alt="" className="h-7 w-auto" />
          <span>© 2026 Ryukyuu · Crypto creator &amp; indie builder</span>
        </div>
        <div className="flex items-center gap-4">
          <a href={X_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
            <XIcon className="h-3.5 w-3.5" /> X
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
            <GithubIcon className="h-4 w-4" /> GitHub
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
            <TelegramIcon className="h-4 w-4" /> Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <SpaceBackground />
      <Reveal />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Work />
        <Builds />
        <Content />
        <Services />
        <Contact />
      </main>
      <Footer />
      <MusicToggle />
    </>
  );
}
