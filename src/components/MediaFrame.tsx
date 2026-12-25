"use client";

import { useState } from "react";
import type { ProjectMedia } from "@/data/portfolio";

interface MediaFrameProps {
  media: ProjectMedia;
  projectId?: string;
}

function RepoMindPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101113] p-3.5 font-mono text-[10px] sm:p-4">
      <div className="flex items-center justify-between border-b border-[#222328] pb-2">
        <div className="flex items-center gap-2 text-[#ededef]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span>repomind / 3-agent pr review</span>
        </div>
        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent)]">
          DeepEval · 64/64
        </span>
      </div>

      <div className="my-auto grid grid-cols-[1.05fr_1fr] gap-2.5 py-2">
        <div className="space-y-1.5 rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] uppercase tracking-wider text-[var(--text-faint)]">
            LangGraph Pipeline
          </p>
          <div className="flex items-center gap-1.5 text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>AST + pgvector RAG</span>
          </div>
          <div className="ml-3 border-l border-[#2a2b32] pl-2 text-[#b4b4bd]">
            <div>↳ 1.00 Tool Accuracy</div>
            <div>↳ ~50 ms cache hit</div>
          </div>
          <div className="mt-1 inline-block rounded border border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent-warm)]">
            4/4 attacks blocked
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] uppercase tracking-wider text-[var(--text-faint)]">
            PR Audit Output
          </p>
          <div className="rounded bg-[#1b1c22] px-2 py-1 text-[#d4d4dc]">
            &gt; trace_calls(&quot;verifyToken&quot;)
          </div>
          <div className="text-[9px] leading-relaxed text-[var(--text-muted)]">
            Ref: <span className="text-[var(--accent)]">jwt.ts#L14-L38</span>
            <br />
            7.26 s median audit
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#222328] pt-2 text-[9px] text-[var(--text-faint)]">
        <span>LangGraph · Celery · Redis</span>
        <span className="text-[var(--accent-warm)]">100% citations</span>
      </div>
    </div>
  );
}

function MediStockPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101113] p-3.5 font-mono text-[10px] sm:p-4">
      <div className="flex items-center justify-between border-b border-[#222328] pb-2">
        <span className="text-[#ededef]">medi-stock / dead-stock-model</span>
        <span className="rounded bg-[var(--accent-warm-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent-warm)]">
          91.5% Acc · 89.2% Rec
        </span>
      </div>

      <div className="my-auto grid grid-cols-[1fr_1.15fr] items-center gap-2.5 py-2">
        <div className="rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] text-[var(--text-faint)]">Dispense Trend</p>
          <svg
            viewBox="0 0 120 44"
            className="mt-1.5 h-10 w-full overflow-visible"
            aria-hidden="true"
          >
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="2,10 22,14 42,12 62,22 82,30 102,34 118,38"
            />
            <circle cx="118" cy="38" r="3" fill="var(--accent-warm)" />
          </svg>
          <p className="mt-1 text-[9px] text-[var(--accent-warm)]">
            5,000 records · 30d alert
          </p>
        </div>

        <div className="space-y-1.5 rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <div className="flex items-center justify-between text-[9px]">
            <span className="text-[#d4d4dc]">AMOX-500</span>
            <span className="text-[var(--accent-warm)]">Expiring &lt;30d</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#23242a]">
            <div className="h-full w-[85%] rounded-full bg-[var(--accent-warm)]" />
          </div>
          <div className="flex items-center justify-between pt-1 text-[9px]">
            <span className="text-[#d4d4dc]">CEFIX-200</span>
            <span className="text-[var(--accent)]">Healthy</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#23242a]">
            <div className="h-full w-[32%] rounded-full bg-[var(--accent)]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#222328] pt-2 text-[9px] text-[var(--text-faint)]">
        <span>FastAPI · XGBoost · React</span>
        <span className="text-[var(--accent)]">Dead-stock alerts</span>
      </div>
    </div>
  );
}

function ChandrarangPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101113] p-3.5 font-mono text-[10px] sm:p-4">
      <div className="flex items-center justify-between border-b border-[#222328] pb-2">
        <span className="text-[#ededef]">nursery-ops / web + mobile</span>
        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent)]">
          Offline Queue Synced
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 py-2">
        <div className="rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] text-[var(--text-faint)]">Batches</p>
          <p className="mt-1 text-sm font-semibold text-[var(--accent)]">142</p>
          <p className="mt-0.5 text-[8px] text-[var(--text-muted)]">Active lots</p>
        </div>
        <div className="rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] text-[var(--text-faint)]">Dispatches</p>
          <p className="mt-1 text-sm font-semibold text-[var(--accent-warm)]">
            18
          </p>
          <p className="mt-0.5 text-[8px] text-[var(--text-muted)]">Wholesale</p>
        </div>
        <div className="rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] text-[var(--text-faint)]">Sync Queue</p>
          <p className="mt-1 text-sm font-semibold text-[#ededef]">0</p>
          <p className="mt-0.5 text-[8px] text-[var(--accent)]">Pending</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#222328] pt-2 text-[9px] text-[var(--text-faint)]">
        <span>React Native · React · PostgreSQL</span>
        <span>OJT Production Release</span>
      </div>
    </div>
  );
}

function RideSharePreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101113] p-3.5 font-mono text-[10px] sm:p-4">
      <div className="flex items-center justify-between border-b border-[#222328] pb-2">
        <span className="text-[#ededef]">rideshare / campus-route</span>
        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent)]">
          @pccoer Verified
        </span>
      </div>

      <div className="my-auto grid grid-cols-[1.15fr_0.85fr] items-center gap-2.5 py-2">
        <div className="relative flex h-20 items-center justify-center rounded-lg border border-[#23242a] bg-[#15161a] p-2">
          <svg
            viewBox="0 0 160 64"
            className="h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M 16 48 Q 55 12, 85 32 T 144 16"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle cx="16" cy="48" r="4" fill="var(--accent-warm)" />
            <circle cx="144" cy="16" r="4" fill="var(--accent)" />
          </svg>
        </div>

        <div className="space-y-1.5 rounded-lg border border-[#23242a] bg-[#15161a] p-2.5">
          <p className="text-[9px] text-[var(--text-faint)]">Ride Handshake</p>
          <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)]">
            OTP · 4829
          </p>
          <p className="text-[9px] text-[var(--accent)]">
            Live GPS: Scoped
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#222328] pt-2 text-[9px] text-[var(--text-faint)]">
        <span>Django · React · Maps JS API</span>
        <span>Firebase Session Lock</span>
      </div>
    </div>
  );
}

function SaheliPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101113] p-3.5 font-mono text-[10px] sm:p-4">
      <div className="flex items-center justify-between border-b border-[#222328] pb-2">
        <span className="text-[#ededef]">sahelicircle / safe-rooms</span>
        <span className="rounded bg-[var(--accent-warm-soft)] px-1.5 py-0.5 text-[9px] text-[var(--accent-warm)]">
          Zero PII · Anon
        </span>
      </div>

      <div className="my-auto space-y-2 py-2">
        <div className="rounded-lg border border-[#23242a] bg-[#15161a] px-3 py-2">
          <div className="flex items-center justify-between text-[9px]">
            <span className="text-[var(--accent)]">Pseudonym #418</span>
            <span className="text-[var(--text-faint)]">Health &amp; Work</span>
          </div>
          <div className="mt-1.5 h-1.5 w-4/5 rounded bg-[#272830]" />
          <div className="mt-1 h-1.5 w-3/5 rounded bg-[#212229]" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-[#23242a] bg-[#15161a] px-3 py-1.5 text-[9px] text-[var(--text-muted)]">
          <span>Rate-limited moderation queue</span>
          <span className="text-[var(--accent)]">14 kB bundle</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#222328] pt-2 text-[9px] text-[var(--text-faint)]">
        <span>React · Node.js · MongoDB</span>
        <span>Low-bandwidth ready</span>
      </div>
    </div>
  );
}

export function MediaFrame({ media, projectId }: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const hasSource = Boolean(media.src) && !hasError;

  function renderBespokePreview() {
    switch (projectId) {
      case "repomind-nexus":
        return <RepoMindPreview />;
      case "medi-stock-ai":
        return <MediStockPreview />;
      case "chandrarang-nursery":
        return <ChandrarangPreview />;
      case "rideshare-campus":
        return <RideSharePreview />;
      case "sahelicircle":
        return <SaheliPreview />;
      default:
        return <RepoMindPreview />;
    }
  }

  return (
    <div className="group/media relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#101113]">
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
        <div className="h-full w-full transition-transform duration-300 ease-out group-hover/media:scale-[1.015]">
          {renderBespokePreview()}
        </div>
      )}
    </div>
  );
}
