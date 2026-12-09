"use client";

import { useEffect, useState } from "react";

/** Sticky section list for case studies; highlights the section in view. */
export function TocNav({ items, ink }: { items: readonly (readonly [string, string])[]; ink: string }) {
  const [active, setActive] = useState(items[0]?.[0]);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Case study sections" className="sticky top-24">
      <p className="eyebrow mb-4">Contents</p>
      <ol className="space-y-1 border-l border-line">
        {items.map(([id, label], i) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px flex gap-3 border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                  isActive ? "font-medium text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
                style={isActive ? { borderColor: ink } : undefined}
              >
                <span className="font-mono text-xs leading-5">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
