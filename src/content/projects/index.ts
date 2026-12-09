import { carbiz } from "./carbiz";
import { propatize } from "./propatize";
import { yalla } from "./yalla";

export const projects = [yalla, propatize, carbiz].sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
