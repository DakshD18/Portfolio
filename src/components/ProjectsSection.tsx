"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { MediaFrame } from "./MediaFrame";

type FilterKey = "All" | "AI & Tools" | "Product & Web";

const FILTERS: FilterKey[] = ["All", "AI & Tools", "Product & Web"];

function isExternalUrl(url: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const isAi = project.category === "ai";

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  }

  return (
    <motion.article
      id={`project-${project.id}`}
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.42,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-6"
    >
      {/* Subtle duotone pointer-tracking spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(500px circle at ${spot.x}% ${spot.y}%, ${
            isAi ? "var(--spotlight)" : "var(--spotlight-warm)"
          }, transparent 60%)`,
        }}
      />

      <div className="relative">
        <MediaFrame media={project.media} />

        {/* Project Header */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                {project.title}
              </h3>
              <span className="font-mono text-xs text-[var(--text-faint)]">
                {project.year}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  isAi
                    ? "border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                }`}
              >
                {isAi ? "AI System" : "Full-Stack"}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 pt-0.5 font-mono text-xs">
            {isExternalUrl(project.liveUrl) ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[var(--accent)] transition-colors duration-150 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ) : (
              <span
                title="Add live deployment URL in src/data/portfolio.ts"
                className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-faint)]"
              >
                Live —
              </span>
            )}

            {isExternalUrl(project.githubUrl) ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent-warm-border)] hover:text-[var(--accent-warm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ) : (
              <span className="text-[var(--text-faint)]">GitHub —</span>
            )}
          </div>
        </div>

        {/* Inline monospace tech tags */}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.tags.slice(0, 5).map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 group-hover:border-[var(--border-strong)]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Engineering Write-Up (Problem / Built / Challenge) */}
        <dl className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm leading-[1.6]">
          <div className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)] sm:pt-0.5">
              Problem
            </dt>
            <dd className="text-[var(--text-primary)]">
              {project.writeup.problem}
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent)] sm:pt-0.5">
              Built
            </dt>
            <dd className="text-[var(--text-primary)]">
              {project.writeup.built}
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-warm)] sm:pt-0.5">
              Challenge
            </dt>
            <dd className="text-[var(--text-primary)]">
              {project.writeup.challenge}
            </dd>
          </div>
        </dl>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<FilterKey>("All");

  const visibleProjects = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "AI & Tools") {
      return projects.filter((p) => p.category === "ai");
    }
    return projects.filter((p) => p.category === "product");
  }, [filter, projects]);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
            <span className="text-[var(--accent-warm)]">03 /</span> Selected
            Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
            Featured <span className="text-[var(--accent)]">Projects</span>
          </h2>
        </motion.div>

        {/* Animated filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by focus"
          className="inline-flex self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1"
        >
          {FILTERS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(key)}
                className={`relative cursor-pointer rounded-md px-3 py-1 font-mono text-[11px] transition-colors duration-150 ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{key}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
