import type { Image } from "../types";

const CONTRA = "https://media.contra.com/image/upload/fl_progressive/c_limit,q_auto:best,w_2100/";

/**
 * Image hosted on Contra. Swap for a local file in /public/work/<slug>/ before
 * launch, so your site doesn't depend on Contra's CDN.
 */
export function contra(id: string, alt: string, caption?: string): Image {
  return { src: `${CONTRA}${id}.webp`, alt, caption };
}
