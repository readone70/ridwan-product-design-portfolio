import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { T } from "./content";

export function ProjectCard({ project, index, priority }: { project: CaseStudy; index: number; priority?: boolean }) {
  const { accent } = project;
  return (
    <article>
      <Link href={`/work/${project.slug}`} className="group block" aria-label={`${project.title}: ${project.headline}`}>
        <div
          className="relative overflow-hidden rounded-3xl p-3 sm:p-5"
          style={{ backgroundColor: accent.tint }}
        >
          <div className="overflow-hidden rounded-2xl">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={2100}
              height={1575}
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority={priority}
              className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <span
            className="absolute right-6 top-6 grid size-12 place-items-center rounded-full bg-surface text-xl opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 sm:right-9 sm:top-9"
            style={{ color: accent.ink }}
            aria-hidden
          >
            ↗
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-xl font-medium">{project.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {project.industry} · <T>{project.year}</T>
            </p>
          </div>
          <div className="md:col-span-6">
            <p className="display text-3xl sm:text-4xl">
              <span className="link">{project.headline}</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.platforms.map((p) => (
                <li key={p} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 gap-4 md:col-span-3 md:grid-cols-1">
            {project.cardStats.map((s, i) => (
              <div key={i} className="flex flex-col-reverse gap-1">
                <dt className="text-sm leading-snug text-muted"><T>{s.label}</T></dt>
                <dd className="display text-4xl" style={{ color: accent.ink }}><T>{s.value}</T></dd>
              </div>
            ))}
          </dl>
        </div>
      </Link>
    </article>
  );
}
