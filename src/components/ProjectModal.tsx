"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { MediaFrame } from "./MediaFrame";
import { useAppContext } from "./Providers";

function isExternalUrl(url: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

export function ProjectModal() {
  const { activeProject, setActiveProject } = useAppContext();
  const [tab, setTab] = useState<"writeup" | "stack">("writeup");
  const projects = portfolioData.projects;

  useEffect(() => {
    setTab("writeup");
  }, [activeProject?.id]);

  const currentIndex = activeProject
    ? projects.findIndex((p) => p.id === activeProject.id)
    : -1;

  function goToOffset(offset: number) {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + offset + projects.length) % projects.length;
    setActiveProject(projects[nextIdx]);
  }

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} details`}
        >
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    activeProject.category === "ai"
                      ? "border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                  }`}
                >
                  {activeProject.category === "ai" ? "AI System" : "Full-Stack"}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeProject.year}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToOffset(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToOffset(1)}
                  aria-label="Next project"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project modal"
                  className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-warm-border)] hover:text-[var(--accent-warm)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6">
              <MediaFrame media={activeProject.media} projectId={activeProject.id} />

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
                  {isExternalUrl(activeProject.liveUrl) && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {isExternalUrl(activeProject.githubUrl) && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Modal Dynamic Tabs */}
              <div className="mt-5 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
                <button
                  type="button"
                  onClick={() => setTab("writeup")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === "writeup"
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Case Study</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab("stack")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === "stack"
                      ? "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Tech Stack ({activeProject.tags.length})</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {tab === "writeup" ? (
                  <motion.dl
                    key="writeup"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4 space-y-3 text-sm leading-[1.65]"
                  >
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        Problem
                      </dt>
                      <dd className="mt-1 text-[var(--text-primary)]">
                        {activeProject.writeup.problem}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                        What Was Built
                      </dt>
                      <dd className="mt-1 text-[var(--text-primary)]">
                        {activeProject.writeup.built}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-warm)]">
                        Key Engineering Challenge
                      </dt>
                      <dd className="mt-1 text-[var(--text-primary)]">
                        {activeProject.writeup.challenge}
                      </dd>
                    </div>
                  </motion.dl>
                ) : (
                  <motion.div
                    key="stack"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4"
                  >
                    <p className="text-xs text-[var(--text-muted)]">
                      Core technologies and runtime architecture used in{" "}
                      {activeProject.title}:
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {activeProject.tags.map((tag, idx) => (
                        <li
                          key={tag}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                            idx % 2 === 0
                              ? "border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                          }`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
