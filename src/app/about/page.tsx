import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, T } from "@/components/content";
import { Reveal } from "@/components/reveal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const [lead, ...rest] = site.about.intro;

  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <p className="eyebrow">About</p>
        <div className={`mt-8 grid gap-12 ${site.about.portrait ? "md:grid-cols-12" : ""}`}>
          <div className={site.about.portrait ? "md:col-span-8" : ""}>
            <Reveal>
              <T as="h1" className="display max-w-5xl text-5xl sm:text-6xl lg:text-7xl">{lead}</T>
            </Reveal>
            <Reveal delay={100}>
              <div className="prose-copy mt-12 max-w-2xl text-lg leading-relaxed text-ink-soft">
                {rest.map((p, i) => (
                  <T key={i} as="p">{p}</T>
                ))}
              </div>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/#work" className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-colors hover:bg-accent">
                See my work
              </Link>
              {site.resumeUrl && (
                <a
                  href="/resume.pdf"
                  download="Ridwan-Maruf-Resume.pdf"
                  className="rounded-full border border-ink/20 px-6 py-3 font-medium transition-colors hover:border-ink"
                >
                  Download résumé (PDF)
                </a>
              )}
            </div>
          </div>
          {site.about.portrait && (
            <div className="md:col-span-4">
              <Image
                src={site.about.portrait.src}
                alt={site.about.portrait.alt}
                width={800}
                height={1000}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
            </div>
          )}
        </div>
      </Container>

      {/* Industries, taken from the case studies */}
      <Container className="mt-24">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug} className="bg-surface p-6">
              <p className="eyebrow" style={{ color: p.accent.ink }}>{p.industry}</p>
              <p className="display mt-3 text-3xl">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.headline}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-28">
        <div className="mb-10 border-b border-line pb-6">
          <p className="eyebrow">Toolkit</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">Skills</h2>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {site.about.skills.map((s) => (
            <div key={s.group}>
              <h3 className="font-medium">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((x) => (
                  <li key={x} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft">
                    <T>{x}</T>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-28">
        <div className="mb-4 border-b border-line pb-6">
          <p className="eyebrow">Experience</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">Where I&apos;ve worked</h2>
        </div>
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

      {site.studio && (
        <Container className="mt-28">
          <div className="grid gap-10 rounded-3xl bg-ink p-8 text-paper sm:p-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow text-paper/60">Studio</p>
              <h2 className="display mt-3 text-4xl sm:text-5xl">I also run {site.studio.name}.</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-paper/75">{site.studio.body}</p>
              <a
                href={site.studio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
              >
                Visit {site.studio.name} ↗
              </a>
            </div>
            <div className="md:col-span-5">
              <p className="eyebrow text-paper/60">Selected clients</p>
              <ul className="mt-4 divide-y divide-paper/15 border-y border-paper/15">
                {site.studio.clients.map((c) => (
                  <li key={c} className="display py-3 text-2xl">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      )}

      {site.about.offTheClock.length > 0 && (
        <Container className="mt-28">
          <p className="eyebrow">Off the clock</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {site.about.offTheClock.map((x, i) => (
              <T key={i} as="p" className="rounded-2xl bg-surface p-6 leading-relaxed">{x}</T>
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
