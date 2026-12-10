"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Experience } from "@/data/experience";

function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-2">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 672px) 420px, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/15" />
          <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-accent-from to-accent-to text-[#05080a] shadow-lg transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
            <Play className="ml-0.5 size-6 fill-current" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * Media for one experience entry. Never crops: images keep their own aspect ratio
 * (object-contain, capped by --exp-media-max-height). Width is capped by `size` (% of the column).
 */
export function ExperienceMedia({ job }: { job: Experience }) {
  const { media, mediaSize } = job;
  const maxWidth = mediaSize ? `${Math.min(100, Math.max(20, mediaSize))}%` : "var(--exp-media-width)";

  return (
    <div style={{ maxWidth }} className="w-full">
      {!media && (
        <div
          role="img"
          aria-label={`Photo or video placeholder for ${job.title}`}
          className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 rounded-[var(--radius-card)] border border-dashed border-border bg-surface-2 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted">TODO: photo or video</span>
          <span className="px-4 text-sm text-muted">Add media in data/experience.ts</span>
        </div>
      )}
      {media?.type === "video" && (
        <>
          <YouTubeFacade id={media.youtubeId} title={media.title} />
          <p className="mt-2 text-sm text-muted">
            {media.title}.{" "}
            <a
              href={`https://www.youtube.com/watch?v=${media.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Watch on YouTube
            </a>
          </p>
        </>
      )}
      {media?.type === "image" && (
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width ?? 1600}
          height={media.height ?? 1200}
          sizes="(min-width: 672px) 420px, 90vw"
          className="h-auto max-h-[var(--exp-media-max-height)] w-full rounded-[var(--radius-card)] border border-border object-contain"
        />
      )}
    </div>
  );
}
