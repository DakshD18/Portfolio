"use client";

import { ArrowUpRight, Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { MediaFrame } from "./MediaFrame";
import { useAppContext } from "./Providers";

type FilterKey = "All" | "AI & Tools" | "Product & Web";

const FILTERS: FilterKey[] = ["All", "AI & Tools", "Product & Web"];

function isExternalUrl(url: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

function ProjectCard({
  project,
  index,
  featured,
}: {
  project: ProjectItem;
  index: number;
  featured: boolean;
}) {
  const { setActiveProject } = useAppContext();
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
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.44,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      onClick={() => setActiveProject(project)}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)] ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Subtle duotone pointer-tracking spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, ${
            isAi ? "var(--spotlight)" : "var(--spotlight-warm)"
          }, transparent 60%)`,
        }}
      />

      <div
        className={`relative grid gap-5 ${
          featured ? "md:grid-cols-[1.15fr_1fr] md:items-center" : ""
        }`}
      >
        <MediaFrame media={project.media} projectId={project.id} />

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    isAi
                      ? "border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                  }`}
                >
                  {isAi ? "AI System" : "Full-Stack"}
                </span>
                <span className="font-mono text-xs text-[var(--text-faint)]">
                  {project.year}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]">
                <Maximize2 className="h-3 w-3" />
                <span>Inspect</span>
              </span>
            </div>

            <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {project.title}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>

            {/* Tech tags */}
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {project.tags.slice(0, 5).map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveProject(project);
              }}
              className="cursor-pointer text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              Open Case Study →
            </button>

            <div
              className="flex items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {isExternalUrl(project.liveUrl) && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {isExternalUrl(project.githubUrl) && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/gh inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-warm)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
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
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-11 sm:py-14"
    >
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
            <span className="text-[var(--accent-warm)]">01 /</span> Selected
            Work · Click any card for details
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

      {/* Multi-column Bento Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={filter === "All" && index === 0}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
