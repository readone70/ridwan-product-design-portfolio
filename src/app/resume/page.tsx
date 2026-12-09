import type { Metadata } from "next";
import { resume } from "@/content/resume";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Résumé" };

/**
 * One-page A4 résumé. On screen it renders as a sheet with a download button;
 * in print (and in the generated PDF) only the sheet is output.
 */
export default function ResumePage() {
  const linkedin = site.socials.find((s) => s.label === "LinkedIn");
  const contra = site.socials.find((s) => s.label === "Contra");

  return (
    <div className="px-4 py-10 sm:py-14 print:p-0">
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="eyebrow">Résumé</p>
        <a
          href="/resume.pdf"
          download="Ridwan-Maruf-Resume.pdf"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          Download PDF ↓
        </a>
      </div>

      <article className="resume-sheet mx-auto bg-white text-[#141414] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] print:shadow-none">
        {/* Header */}
        <header className="flex items-start justify-between gap-8 border-b border-[#e2ded5] pb-4">
          <div>
            <h1 className="display text-[34pt] leading-none !tracking-normal">{site.name}</h1>
            <p className="mt-2 text-[10.5pt] text-[#3a3936]">{resume.headline}</p>
          </div>
          <ul className="shrink-0 space-y-0.5 text-right text-[8.5pt] leading-snug text-[#3a3936]">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {linkedin && (
              <li>
                <a href={linkedin.href}>{linkedin.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
              </li>
            )}
            {contra && (
              <li>
                <a href={contra.href}>{contra.href.replace(/^https:\/\//, "")}</a>
              </li>
            )}
          </ul>
        </header>

        {/* Summary */}
        <section className="mt-3">
          <p className="text-[9.5pt] leading-normal text-[#3a3936]">{resume.summary}</p>
        </section>

        {/* Experience */}
        <section className="mt-4">
          <h2 className="resume-label">Experience</h2>
          <div className="mt-2 space-y-2">
            {resume.experience.map((r) => (
              <div key={r.company} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[10.5pt]">
                    <span className="font-semibold">{r.company}</span>
                    <span className="text-[#6b6a66]"> · {r.role}</span>
                  </p>
                  <p className="shrink-0 font-mono text-[8pt] text-[#6b6a66]">{r.period}</p>
                </div>
                {r.context && <p className="text-[8.5pt] italic text-[#6b6a66]">{r.context}</p>}
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] leading-snug text-[#3a3936] marker:text-[#e4572e]">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills and education, side by side */}
        <div className="mt-4 grid grid-cols-[1fr_15rem] gap-8">
          <section>
            <h2 className="resume-label">Skills</h2>
            <dl className="mt-2 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-0.5 text-[8.5pt] leading-snug">
              {resume.skills.map((s) => (
                <div key={s.group} className="contents">
                  <dt className="font-semibold">{s.group}</dt>
                  <dd className="text-[#3a3936]">{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="resume-label">Education</h2>
            <ul className="mt-2 space-y-1.5 text-[8.5pt] leading-snug">
              {resume.education.map((e) => (
                <li key={e.title}>
                  <span className="block font-semibold">{e.title}</span>
                  {e.detail && <span className="text-[#6b6a66]">{e.detail}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
