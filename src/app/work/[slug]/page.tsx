import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container, Figure, MaybeLink, Stats, T } from "@/components/content";
import { Reveal } from "@/components/reveal";
import { TocNav } from "@/components/toc-nav";
import { getNextProject, getProject, projects } from "@/content/projects";
import type { CaseStudy } from "@/content/types";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

const TOC = [
  ["context", "Context"],
  ["problem", "Problem"],
  ["research", "Research"],
  ["decisions", "Decisions"],
  ["solution", "Solution"],
  ["impact", "Impact"],
  ["reflection", "Reflection"],
] as const;

function Section({ n, id, heading, children }: { n: number; id: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-10 pb-20 md:pb-28">
      <p className="eyebrow">
        {String(n).padStart(2, "0")} · {TOC[n - 1][1]}
      </p>
      <h2 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">{heading}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Paras({ items }: { items: string[] }) {
  return (
    <div className="prose-copy max-w-2xl text-lg leading-relaxed text-ink-soft">
      {items.map((b, i) => (
        <T key={i} as="p">{b}</T>
      ))}
    </div>
  );
}

// The URL is read inside <Suspense> so every case study link shares one
// prefetched shell and navigation stays instant.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CaseStudyView params={params} />
    </Suspense>
  );
}

async function CaseStudyView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return <CaseStudyBody p={p} next={getNextProject(slug)} />;
}

function CaseStudyBody({ p, next }: { p: CaseStudy; next: CaseStudy }) {
  const { tint, ink } = p.accent;

  return (
    <article>
      {/* Header band in the project's tint */}
      <header style={{ backgroundColor: tint }}>
        <Container className="pb-40 pt-10 sm:pb-56 sm:pt-14">
          <Link href="/#work" className="eyebrow link !text-ink-soft">
            ← All work
          </Link>
          <p className="eyebrow mt-12" style={{ color: ink }}>
            {p.industry} · <T>{p.year}</T>
          </p>
          <h1 className="display mt-4 text-6xl sm:text-8xl">{p.title}</h1>
          <p className="display mt-6 max-w-3xl text-3xl font-medium! text-ink sm:text-4xl">{p.headline}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {p.platforms.map((x) => (
              <li key={x} className="rounded-full bg-surface/70 px-3 py-1 text-sm text-ink-soft">{x}</li>
            ))}
          </ul>
        </Container>
      </header>

      {/* Cover overlapping the band */}
      <Container className="-mt-32 sm:-mt-44">
        <div className="overflow-hidden rounded-3xl bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]">
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            width={2100}
            height={1575}
            sizes="(max-width: 1152px) 100vw, 1152px"
            priority
            className="aspect-[16/10] h-auto w-full object-cover"
          />
        </div>
      </Container>

      {/* Summary, meta and headline stats */}
      <Container className="mt-16 md:mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">At a glance</p>
            <p className="mt-5 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{p.atAGlance}</p>
          </div>
          <dl className="space-y-5 md:col-span-4 md:border-l md:border-line md:pl-8">
            {p.meta.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow">{m.label}</dt>
                <dd className="mt-1 leading-snug"><T>{m.value}</T></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-14">
          <Stats stats={p.stats} ink={ink} />
        </div>
      </Container>

      {/* Body with sticky contents */}
      <Container className="mt-24 md:mt-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <TocNav items={TOC} ink={ink} />
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <Section n={1} id="context" heading={p.context.heading}>
              <Paras items={p.context.body} />
              {p.context.image && <Figure image={p.context.image} tint={tint} className="mt-12" />}
            </Section>

            <Section n={2} id="problem" heading={p.problem.heading}>
              <Paras items={p.problem.body} />
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {[
                  ["User need", p.problem.userNeed],
                  ["Business need", p.problem.businessNeed],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-2xl p-6" style={{ backgroundColor: tint }}>
                    <p className="eyebrow" style={{ color: ink }}>{label}</p>
                    <T as="p" className="display mt-3 text-2xl leading-snug font-medium!">{text}</T>
                  </div>
                ))}
              </div>
              {p.problem.image && <Figure image={p.problem.image} tint={tint} className="mt-12" />}
            </Section>

            <Section n={3} id="research" heading={p.research.heading}>
              <Paras items={p.research.body} />
              <p className="eyebrow mt-12">Key insights</p>
              <ol className="mt-5 grid gap-4">
                {p.research.insights.map((x, i) => (
                  <li key={i} className="flex gap-5 rounded-2xl border border-line bg-surface p-6">
                    <span className="display text-3xl leading-none" style={{ color: ink }}>{i + 1}</span>
                    <T as="p" className="leading-relaxed text-ink-soft">{x}</T>
                  </li>
                ))}
              </ol>
            </Section>

            <Section n={4} id="decisions" heading={p.decisions.heading}>
              {p.decisions.intro && <Paras items={[p.decisions.intro]} />}
              <div className="mt-12 space-y-16">
                {p.decisions.items.map((d, i) => (
                  <Reveal key={i}>
                    <p className="eyebrow" style={{ color: ink }}>Decision {String(i + 1).padStart(2, "0")}</p>
                    <T as="h3" className="display mt-3 max-w-2xl text-3xl">{d.title}</T>
                    <T as="p" className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{d.body}</T>
                    {d.alternatives && (
                      <p className="mt-5 max-w-2xl border-l-2 pl-4 text-ink-soft" style={{ borderColor: ink }}>
                        <span className="eyebrow mr-2">Considered</span>
                        <T>{d.alternatives}</T>
                      </p>
                    )}
                    {d.image && <Figure image={d.image} tint={tint} className="mt-8" />}
                  </Reveal>
                ))}
              </div>
            </Section>

            <Section n={5} id="solution" heading={p.solution.heading}>
              {p.solution.intro && <Paras items={[p.solution.intro]} />}

              {p.solution.flow && (
                <figure className="mt-12 rounded-3xl p-6 sm:p-8" style={{ backgroundColor: tint }}>
                  <p className="eyebrow" style={{ color: ink }}>How it connects</p>
                  <h3 className="display mt-3 text-3xl">{p.solution.flow.heading}</h3>
                  <T as="p" className="mt-3 max-w-2xl text-ink-soft">{p.solution.flow.body}</T>
                  <ol className="mt-8 grid gap-3 md:grid-cols-5">
                    {p.solution.flow.steps.map((s, i) => (
                      <li key={i} className="relative rounded-2xl bg-surface p-4 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                          <span
                            className="rounded-full px-2 py-0.5 text-xs font-medium"
                            style={s.actor === "Resident" ? { backgroundColor: ink, color: "#fff" } : { backgroundColor: "var(--ink)", color: "var(--paper)" }}
                          >
                            {s.actor}
                          </span>
                        </div>
                        <p className="mt-3 text-xs text-muted">{s.surface}</p>
                        <p className="mt-1 leading-snug"><T>{s.action}</T></p>
                        {i < p.solution.flow!.steps.length - 1 && (
                          <span aria-hidden className="absolute -right-2.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-surface text-xs text-muted shadow-sm md:grid">
                            →
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </figure>
              )}

              <div className="mt-16 space-y-16">
                {p.solution.features.map((f, i) =>
                  f.image ? (
                    <Reveal key={i}>
                      <T as="h3" className="display text-3xl">{f.title}</T>
                      <T as="p" className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{f.body}</T>
                      <Figure image={f.image} tint={tint} className="mt-8" />
                    </Reveal>
                  ) : null,
                )}
              </div>

              {/* Features without screens: compact grid */}
              {p.solution.features.some((f) => !f.image) && (
                <div className="mt-16 grid gap-4 sm:grid-cols-2">
                  {p.solution.features
                    .filter((f) => !f.image)
                    .map((f, i) => (
                      <div key={i} className="rounded-2xl border border-line bg-surface p-6">
                        <T as="h3" className="text-lg font-medium">{f.title}</T>
                        <T as="p" className="mt-2 leading-relaxed text-ink-soft">{f.body}</T>
                      </div>
                    ))}
                </div>
              )}

              {p.solution.gallery && p.solution.gallery.length > 0 && (
                <div className="mt-16 grid gap-6 md:grid-cols-2">
                  {p.solution.gallery.map((g, i) => (
                    <Figure key={i} image={g} tint={tint} className={i === p.solution.gallery!.length - 1 && i % 2 === 0 ? "md:col-span-2" : ""} />
                  ))}
                </div>
              )}
            </Section>

            <Section n={6} id="impact" heading={p.impact.heading}>
              <Paras items={p.impact.body} />
              {p.impact.stats && (
                <div className="mt-10">
                  <Stats stats={p.impact.stats} ink={ink} />
                </div>
              )}
            </Section>

            <Section n={7} id="reflection" heading={p.reflection.heading}>
              <ol className="space-y-8">
                {p.reflection.learnings.map((x, i) => {
                  // Lead sentence becomes the takeaway; the rest is the explanation.
                  const cut = x.indexOf(". ");
                  const lead = cut > 0 ? x.slice(0, cut + 1) : x;
                  const rest = cut > 0 ? x.slice(cut + 2) : "";
                  return (
                    <li key={i} className="grid gap-3 border-b border-line pb-8 md:grid-cols-12">
                      <span className="font-mono text-sm text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                      <div className="md:col-span-11">
                        <T as="p" className="display text-2xl leading-snug sm:text-3xl">{lead}</T>
                        {rest && <T as="p" className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{rest}</T>}
                      </div>
                    </li>
                  );
                })}
              </ol>
              {p.reflection.next && <T as="p" className="mt-8 text-lg">{p.reflection.next}</T>}
            </Section>

            {/* Deliverables + links */}
            <section className="grid gap-10 border-t border-line pt-10 md:grid-cols-2">
              <div>
                <p className="eyebrow">Deliverables</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.deliverables.map((d) => (
                    <li key={d} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">{d}</li>
                  ))}
                </ul>
              </div>
              {p.links && (
                <div>
                  <p className="eyebrow">Links</p>
                  <ul className="mt-5 space-y-2">
                    {p.links.map((l) => (
                      <li key={l.href}>
                        <MaybeLink href={l.href}>{l.label} ↗</MaybeLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        </div>
      </Container>

      {/* Next project */}
      <Container className="mt-28">
        <Link
          href={`/work/${next.slug}`}
          className="group grid items-center gap-8 overflow-hidden rounded-3xl p-6 sm:p-10 md:grid-cols-2"
          style={{ backgroundColor: next.accent.tint }}
        >
          <div>
            <p className="eyebrow" style={{ color: next.accent.ink }}>Next case study</p>
            <p className="display mt-4 text-5xl sm:text-6xl">{next.title}</p>
            <p className="display mt-3 text-2xl font-medium! text-ink">{next.headline}</p>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors group-hover:bg-accent">
              Read case study <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <Image
              src={next.cover.src}
              alt=""
              width={2100}
              height={1575}
              sizes="(max-width: 768px) 115vw, 640px"
              className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        </Link>
      </Container>
    </article>
  );
}
