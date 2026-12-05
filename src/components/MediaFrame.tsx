"use client";

import { Film, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import type { ProjectMedia } from "@/data/portfolio";

interface MediaFrameProps {
  media: ProjectMedia;
}

export function MediaFrame({ media }: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const hasSource = Boolean(media.src) && !hasError;

  return (
    <div className="group/media relative aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
      {hasSource ? (
        media.type === "video" ? (
          <video
            src={media.src ?? undefined}
            poster={media.poster}
            autoPlay
            loop
            muted
            playsInline
            aria-label={media.alt}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/media:scale-[1.015]"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.src ?? ""}
            alt={media.alt}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/media:scale-[1.015]"
          />
        )
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
          {/* Subtle corner registration ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[var(--border-strong)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-[var(--border-strong)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[var(--border-strong)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[var(--border-strong)]"
          />

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
              {media.type === "video" ? (
                <Film className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
              )}
              <span>
                {media.type === "video"
                  ? "16:9 · MP4 / WebM"
                  : "16:9 · Screenshot"}
              </span>
            </span>

            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              Media Slot
            </span>
          </div>

          <div className="my-auto py-4 text-center transition-transform duration-200 group-hover/media:-translate-y-0.5">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {media.placeholderTitle}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
              {media.placeholderHint}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[10px] text-[var(--text-faint)]">
            <span>src/data/portfolio.ts</span>
            <span>aspect-video</span>
          </div>
        </div>
      )}
    </div>
  );
}
