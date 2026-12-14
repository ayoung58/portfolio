"use client";

import Image from "next/image";
import { site } from "@/data/site";

/** Headshot beside the hero copy. Path is set in data/site.ts → portrait. */
export function HeroPortrait({ className }: { className?: string }) {
  const { src, alt } = site.portrait;
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-2 ${className ?? ""}`}
    >
      <Image
        src={src}
        alt={alt}
        width={640}
        height={640}
        priority
        sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 192px"
        className="aspect-square size-full object-cover"
      />
    </span>
  );
}