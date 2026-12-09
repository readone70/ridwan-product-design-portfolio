import Image from "next/image";
import Link from "next/link";
import type { Image as Img, Stat } from "@/content/types";

export const isTodo = (s?: string) => !!s && s.trim().startsWith("TODO");

const todoClass = "rounded bg-amber-100 px-1 text-amber-900 outline outline-1 outline-amber-300";

/** Renders text, and highlights "TODO:" placeholders so content gaps are visible. */
export function T({
  children,
  as: Tag = "span",
  className,
}: {
  children: string;
  as?: "span" | "p" | "li" | "h1" | "h2" | "h3";
  className?: string;
}) {
  if (isTodo(children)) return <Tag className={`${className ?? ""} ${todoClass}`}>{children}</Tag>;
  // A sentence followed by an inline note: "Real copy. TODO: add detail."
  const i = children.indexOf("TODO:");
  if (i > 0) {
    return (
      <Tag className={className}>
        {children.slice(0, i)}
        <mark className={todoClass}>{children.slice(i)}</mark>
      </Tag>
    );
  }
  return <Tag className={className}>{children}</Tag>;
}

/** A link whose href may still be a TODO placeholder. */
export function MaybeLink({
  href,
  children,
  className = "link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (isTodo(href)) return <T>{`${children} (${href})`}</T>;
  const external = href.startsWith("http");
  if (external || href.startsWith("mailto:")) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Figure({
  image,
  priority,
  tint,
  className = "",
}: {
  image: Img;
  priority?: boolean;
  tint?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: tint ?? "var(--line)" }}>
        <Image
          src={image.src}
          alt={image.alt}
          width={2100}
          height={1575}
          sizes="(max-width: 1152px) 100vw, 1152px"
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{image.caption ?? image.alt}</figcaption>
    </figure>
  );
}

export function Stats({ stats, ink }: { stats: Stat[]; ink?: string }) {
  return (
    <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3">
      {stats.map((s, i) => (
        // Label is the <dt> for screen readers; flex-col-reverse shows the value first.
        <div key={i} className="flex flex-col-reverse justify-end gap-2 bg-surface p-6">
          <dt className="text-sm leading-snug text-muted">
            <T>{s.label}</T>
          </dt>
          <dd className="display text-5xl" style={{ color: ink }}>
            <T>{s.value}</T>
          </dd>
        </div>
      ))}
    </dl>
  );
}
