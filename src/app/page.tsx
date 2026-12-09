import Image from "next/image";
import Link from "next/link";
import { Container, T } from "@/components/content";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/** Renders _word_ as italic accent text inside a headline; a newline starts a new line. */
function Emph({ text }: { text: string }) {
  return (
    <>
      {text.split(/(_[^_]+_|\n)/g).map((part, i) =>
        part === "\n" ? (
          <br key={i} />
        ) : part.startsWith("_") && part.endsWith("_") ? (
          <em key={i} className="text-accent">
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}

function SectionHead({ eyebrow, title, count }: { eyebrow: string; title: string; count?: number }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 border-b border-line pb-6">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
      </div>
      {count !== undefined && <span className="eyebrow">({String(count).padStart(2, "0")})</span>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Container className="pb-20 pt-16 sm:pt-24 md:pb-28">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-3 text-sm text-ink-soft">
            {site.about.portrait && (
              <Image
                src={site.about.portrait.src}
                alt=""
                width={56}
                height={56}
                className="size-7 rounded-full object-cover object-top"
              />
            )}
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {site.role}{site.currentCompany && ` at ${site.currentCompany}`} · <T>{site.location}</T>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="display mt-8 max-w-5xl text-5xl sm:text-7xl lg:text-[5.75rem]">
            <Emph text={site.heroTitle} />
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="text-lg leading-relaxed text-ink-soft md:col-span-6">{site.heroSubtitle}</p>
            <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end">
              <Link href="#work" className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-colors hover:bg-accent">
                See selected work
              </Link>
              <Link href="/about" className="rounded-full border border-ink/20 px-6 py-3 font-medium transition-colors hover:border-ink">
                About me
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Quick index of the work */}
        <Reveal delay={240}>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group flex h-full items-center gap-4 bg-surface p-5 transition-colors hover:bg-paper">
                  <span className="size-10 shrink-0 rounded-full" style={{ backgroundColor: p.accent.tint, boxShadow: `inset 0 0 0 6px ${p.accent.tint}, inset 0 0 0 20px ${p.accent.ink}` }} aria-hidden />
                  <span>
                    <span className="block font-medium">{p.title}</span>
                    <span className="block text-sm text-muted">{p.industry}</span>
                  </span>
                  <span className="ml-auto text-muted transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      {/* 2. Selected work */}
      <section id="work" className="scroll-mt-20">
        <Container>
          <SectionHead eyebrow="Case studies" title="Selected work" count={projects.length} />
          <div className="space-y-24 md:space-y-32">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <ProjectCard project={p} index={i} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Principles */}
      <Container className="mt-32 md:mt-40">
        <SectionHead eyebrow="Principles" title="What I care about" />
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {site.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <p className="eyebrow text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-4 text-3xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* 4. Process */}
      <Container className="mt-32 md:mt-40">
        <SectionHead eyebrow="Process" title="How I work" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.map((s, i) => (
            <li key={s.step}>
              <Reveal delay={i * 80} className="h-full rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Step {String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-10 bg-line" aria-hidden />
                </div>
                <h3 className="mt-10 text-lg font-medium">{s.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>

      {/* 5. Experience */}
      <Container className="mt-32 md:mt-40">
        <SectionHead eyebrow="Experience" title="Where I've worked" />
        <ul>
          {site.experience.map((e, i) => (
            <li key={i} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6">
              <span className="display text-2xl md:col-span-3"><T>{e.company}</T></span>
              <span className="md:col-span-7">
                <span className="font-medium">{e.role}</span>
                <span className="mt-1 block leading-relaxed text-ink-soft">{e.summary}</span>
              </span>
              <span className="font-mono text-sm text-muted md:col-span-2 md:text-right"><T>{e.period}</T></span>
            </li>
          ))}
        </ul>
      </Container>

      {/* 6. Social proof (hidden until there are testimonials) */}
      {site.testimonials.length > 0 && (
        <Container className="mt-32 md:mt-40">
          <SectionHead eyebrow="Testimonials" title="Kind words" />
          <div className="grid gap-6 md:grid-cols-2">
            {site.testimonials.map((t, i) => (
              <figure key={i} className="rounded-2xl bg-surface p-8">
                <blockquote className="display text-2xl leading-snug">
                  <T>{t.quote}</T>
                </blockquote>
                <figcaption className="mt-6 text-sm text-muted">
                  <T>{t.name}</T> · <T>{t.title}</T>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
