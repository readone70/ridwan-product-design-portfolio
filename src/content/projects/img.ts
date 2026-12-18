import type { Image } from "../types";

/** Image served from /public/work/<slug>/. */
export function local(slug: string, file: string, alt: string, caption?: string): Image {
  return { src: `/work/${slug}/${file}`, alt, caption };
}
