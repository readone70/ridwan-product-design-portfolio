import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/content";
import { Reveal } from "@/components/reveal";
import { hasGallery, visibleGallery } from "@/content/gallery";
import type { GalleryItem, GallerySection } from "@/content/types";

export const metadata: Metadata = {
  title: "More",
  description: "More product, brand, graphic and website design work by Ridwan Maruf.",
};

function Card({ item, crop, columns = 2 }: { item: GalleryItem } & Pick<GallerySection, "crop" | "columns">) {
  const cropped = crop && !item.wide;
  const body = (
    <>
      <div className="overflow-hidden rounded-2xl bg-line">
        <Image
          src={item.image}
          alt={item.alt}
          placeholder={item.image.blurDataURL ? "blur" : "empty"}
          sizes={
            item.wide
              ? "(max-width: 1152px) 100vw, 1088px"
              : cropped
                ? // Cropping trims the sides of wide images, so ask for up to 15% more width.
                  "(max-width: 640px) 115vw, (max-width: 1152px) 58vw, 612px"
                : `(max-width: 640px) 100vw, ${columns === 3 ? "(max-width: 1024px) 50vw, 347px" : "(max-width: 1152px) 50vw, 532px"}`
          }
          className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
            cropped ? "aspect-[7/5] object-cover" : "h-auto"
          }`}
          style={cropped ? { objectPosition: item.focus } : undefined}
        />
      </div>
      {(item.title || item.note || item.href) && (
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            {item.title && <h3 className="font-medium">{item.title}</h3>}
            {item.note && <p className="mt-1 text-sm text-muted">{item.note}</p>}
          </div>
          {item.href && (
            <span className="shrink-0 text-sm text-ink-soft transition-colors group-hover:text-accent">
              Visit <span aria-hidden>↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          )}
        </div>
      )}
    </>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noreferrer" className="group block">
      {body}
    </a>
  ) : (
    body
  );
}

/** Development only: marks a section that still needs images. */
function Placeholders() {
  return [1, 2].map((n) => (
    <li
      key={n}
      className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-muted/40 text-sm text-muted"
    >
      Image to come
    </li>
  ));
}

export default function MorePage() {
  if (!hasGallery) notFound();

  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <p className="eyebrow">More</p>
        <h1 className="display mt-8 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">More of my work, in pictures.</h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
          Product, brand, graphic and website design beyond the case studies.
        </p>
        <nav aria-label="Sections" className="mt-10 flex flex-wrap gap-2">
          {visibleGallery.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-line bg-surface px-4 py-2 text-sm transition-colors hover:border-ink"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </Container>

      {visibleGallery.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-20 pt-24 sm:pt-28">
          <Container>
            <h2 id={`${s.id}-title`} className="display border-b border-line pb-6 text-4xl sm:text-5xl">
              {s.title}
            </h2>
            <ul
              className={`mt-10 grid items-start gap-x-6 sm:grid-cols-2 ${
                s.items.some((item) => item.title) ? "gap-y-12" : "gap-y-6"
              } ${s.columns === 3 ? "lg:grid-cols-3" : ""}`}
            >
              {s.items.length === 0 && <Placeholders />}
              {s.items.map((item) => (
                <li key={item.image.src} className={item.wide ? "sm:col-span-full" : undefined}>
                  <Reveal>
                    <Card item={item} crop={s.crop} columns={s.columns} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
    </>
  );
}
