import Link from "next/link";
import { hasGallery } from "@/content/gallery";
import { site } from "@/content/site";
import { Container, MaybeLink, T, isTodo } from "./content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 print:hidden border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[0.7rem] font-semibold text-paper transition-transform group-hover:rotate-[-8deg]"
          >
            RM
          </span>
          {/* Phones show only the monogram, to leave room for the nav */}
          <span className="font-medium max-sm:sr-only">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-3.5 text-sm sm:gap-7">
          <Link href="/#work" className="link">Work</Link>
          {hasGallery && <Link href="/more" className="link">More</Link>}
          <Link href="/about" className="link">About</Link>
          {site.resumeUrl && <MaybeLink href={site.resumeUrl}>Résumé</MaybeLink>}
          <Link href="/#contact" className="link max-[359px]:hidden sm:hidden">Contact</Link>
          <Link
            href="/#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-paper transition-colors hover:bg-accent sm:inline-block"
          >
            Get in touch
          </Link>
        </nav>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-32 bg-ink text-paper print:hidden">
      <Container className="py-20 sm:py-28">
        <p className="eyebrow !text-paper/60">Contact</p>
        <h2 className="display mt-6 max-w-4xl text-5xl sm:text-7xl md:text-8xl">
          Let&apos;s build something people <em className="text-accent">trust.</em>
        </h2>
        <p className="mt-8 max-w-xl text-lg text-paper/70">
          <T>{site.availability}</T>
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {site.email && !isTodo(site.email) && (
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
            >
              {site.email}
            </a>
          )}
          {site.socials.map((s, i) => (
            <MaybeLink
              key={s.label}
              href={s.href}
              className={
                i === 0 && !site.email
                  ? "rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
                  : "rounded-full border border-paper/25 px-6 py-3 transition-colors hover:border-paper"
              }
            >
              {i === 0 && !site.email ? `Message me on ${s.label} ↗` : `${s.label} ↗`}
            </MaybeLink>
          ))}
        </div>
        <div className="mt-24 flex flex-col justify-between gap-2 border-t border-paper/15 pt-6 text-sm text-paper/50 sm:flex-row">
          <span>© 2026 {site.name}</span>
          <span>{site.role} · <T>{site.location}</T></span>
        </div>
      </Container>
    </footer>
  );
}
