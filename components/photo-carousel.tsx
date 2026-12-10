"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { hobbyPhotos, hobbyPhotoPlaceholders } from "@/data/hobbies";
import { Button } from "@/components/ui/button";

/** Dependency-free carousel: CSS scroll-snap + prev/next buttons. Arrow keys scroll when focused. */
export function PhotoCarousel() {
  const ref = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const go = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Photos beyond code">
      <div className="mb-3 flex justify-end gap-2">
        <Button variant="outline" size="icon" aria-label="Previous photos" onClick={() => go(-1)}>
          <ChevronLeft />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next photos" onClick={() => go(1)}>
          <ChevronRight />
        </Button>
      </div>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label="Photo list, scroll horizontally"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]"
      >
        {hobbyPhotos.length > 0
          ? hobbyPhotos.map((p) => (
              <li key={p.src} className="relative aspect-[4/3] shrink-0 basis-[82%] snap-start overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-2 sm:basis-[48%]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 460px, 82vw" className="object-cover" />
                {p.caption && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs backdrop-blur">
                    {p.caption}
                  </span>
                )}
              </li>
            ))
          : hobbyPhotoPlaceholders.map((label) => (
              <li
                key={label}
                className="flex aspect-[4/3] shrink-0 basis-[82%] snap-start flex-col items-center justify-center gap-1 rounded-[var(--radius-card)] border border-dashed border-border bg-surface-2 text-center sm:basis-[48%]"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-muted">TODO: photo</span>
                <span className="text-sm text-muted">{label}</span>
              </li>
            ))}
      </ul>
    </div>
  );
}
