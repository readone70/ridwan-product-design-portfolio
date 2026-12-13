import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/content";
import { site } from "@/content/site";
import { resumeRequestHref } from "@/lib/resume-request";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
  const linkedin = site.socials.find((s) => s.label === "LinkedIn");

  return (
    <Container className="pt-16 sm:pt-24">
      <p className="eyebrow">Résumé</p>
      <h1 className="display mt-6 max-w-3xl text-5xl sm:text-6xl">Want my résumé? Just ask.</h1>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
        I share my résumé on request. Send me a quick email with your name, company and the role you&apos;re
        hiring for, and I&apos;ll reply with the PDF.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={resumeRequestHref}
          className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-colors hover:bg-accent"
        >
          Request my résumé
        </a>
        <Link
          href="/#work"
          className="rounded-full border border-ink/20 px-6 py-3 font-medium transition-colors hover:border-ink"
        >
          See my work
        </Link>
      </div>
      <p className="mt-6 text-sm text-muted">
        Email doesn&apos;t open? Write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
        {linkedin && (
          <>
            {" "}or message me on <a className="link" href={linkedin.href} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </>
        )}
        .
      </p>
    </Container>
  );
}
