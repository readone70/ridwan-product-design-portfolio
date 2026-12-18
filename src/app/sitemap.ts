import type { MetadataRoute } from "next";
import { hasGallery } from "@/content/gallery";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...(hasGallery ? [{ url: `${siteUrl}/more`, priority: 0.8 }] : []),
    { url: `${siteUrl}/about`, priority: 0.8 },
    { url: `${siteUrl}/resume`, priority: 0.6 },
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, priority: 0.9 })),
  ];
}
