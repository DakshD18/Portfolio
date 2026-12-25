"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

const FOCUS_PILLARS = [
  {
    id: "ai",
    short: "AI",
    title: "Generative AI & Agentic Systems",
    accent: "teal" as const,
    tags: ["LangGraph", "LangChain", "Hybrid RAG", "DeepEval", "pgvector"],
    detail:
      "Designing multi-agent LangGraph + LangChain workflows, Gemini ReAct loops with function calling, Tree-sitter AST parsing, and DeepEval-verified RAG pipelines.",
  },
  {
    id: "ml",
    short: "ML",
    title: "Machine Learning",
    accent: "warm" as const,
    tags: ["XGBoost", "TensorFlow", "CNN", "SentenceTransformers", "DQN / PPO / SAC"],
    detail:
      "Building tabular predictive models with XGBoost (91.5% accuracy on 5,000 inventory records), CNNs in TensorFlow, and Deep RL agents for PacMan, Lunar Lander, and Kung Fu.",
  },
  {
    id: "fullstack",
    short: "Full-Stack",
    title: "Full-Stack Development",
    accent: "teal" as const,
    tags: ["FastAPI", "Django", "React", "Celery + Redis", "PostgreSQL"],
    detail:
      "Shipping end-to-end web and mobile products—covering REST APIs, Celery/Redis async task queues, database modeling, and responsive React + React Native interfaces.",
  },
  {
    id: "competitive",
    short: "Competitive",
    title: "Competitive Programming",
    accent: "warm" as const,
    tags: ["C++", "Python", "150+ LeetCode", "100+ CodeChef", "DSA"],
    detail:
      "Solved 250+ algorithmic problems across LeetCode and CodeChef with a focus on data structures, graphs, dynamic programming, and clean complexity bounds.",
  },
];

export function ExperienceSection() {
  const { education, achievements, certifications, about } = portfolioData;
  const [courseworkOpen, setCourseworkOpen] = useState(true);
  const [activePillarId, setActivePillarId] = useState<string>("ai");

  const activePillar =
    FOCUS_PILLARS.find((p) => p.id === activePillarId) ?? FOCUS_PILLARS[0];

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-11 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, ease }}
        className="mb-6"
      >
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="text-[var(--accent-warm)]">02 /</span> Technical
          Stack &amp; Education
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
          <span className="text-[var(--accent)]">Arsenal</span>
        </h2>
      </motion.div>

      {/* Evenly Sized 2x2 Stack Grid + Education Card */}
      <div className="grid items-stretch gap-4 lg:grid-cols-[1.22fr_0.88fr]">
        <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {about.tools.map((group, idx) => {
            const hasOddItem = group.items.length % 2 === 1;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.07, ease }}
                className="card-bevel group flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <dt
                  className={`font-mono text-[11px] uppercase tracking-[0.06em] ${
                    idx % 2 === 0
                      ? "text-[var(--accent)]"
                      : "text-[var(--accent-warm)]"
                  }`}
                >
                  {group.category}
                </dt>
                <dd className="mt-3 grid flex-1 grid-cols-2 gap-2">
                  {group.items.map((item, itemIdx) => {
                    const isLastOdd =
                      hasOddItem && itemIdx === group.items.length - 1;
                    return (
                      <span
                        key={item}
                        className={`flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-center font-mono text-xs font-medium text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)] ${
                          isLastOdd ? "col-span-2" : ""
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </dd>
              </motion.div>
            );
          })}
        </dl>

        {/* Education Card with Coursework Open by Default */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.44, delay: 0.16, ease }}
          className="card-bevel flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
        >
          <div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                Education · {education.period}
              </p>
              <h3 className="mt-1.5 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                {education.degree}
              </h3>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {education.institution}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--text-faint)]">
              {education.university} · {education.location}
            </p>
          </div>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
            <button
              type="button"
              onClick={() => setCourseworkOpen((prev) => !prev)}
              aria-expanded={courseworkOpen}
              className="flex w-full cursor-pointer items-center justify-between rounded font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Relevant Coursework ({education.coursework.length})</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  courseworkOpen ? "rotate-180 text-[var(--accent)]" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {courseworkOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Know Me As Developer — Interactive 4-Pillar Stage + Achievements */}
      <motion.div
        id="about"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.45, ease }}
        className="mt-9 scroll-mt-24 border-t border-[var(--border-subtle)] pt-9"
      >
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="text-[var(--accent-warm)]">03 /</span> About Me
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
          <span className="text-[var(--accent-warm)]">Know Me As</span>{" "}
          Developer
        </h2>

        <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[0.98fr_1.02fr]">
          {/* Left: Bio + Interactive 2x2 Pillar Selector & Dynamic Stage */}
          <div className="flex flex-col gap-3.5">
            <div className="space-y-3 text-[15px] leading-[1.65] text-[var(--text-muted)]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 4 Distinct Interactive Discipline Tabs */}
            <div
              role="tablist"
              aria-label="Developer disciplines"
              className="grid grid-cols-2 gap-2.5"
            >
              {FOCUS_PILLARS.map((pillar) => {
                const isActive = activePillarId === pillar.id;
                const isWarm = pillar.accent === "warm";
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`relative cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? isWarm
                          ? "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)]"
                          : "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isWarm
                            ? "bg-[var(--accent-warm)]"
                            : "bg-[var(--accent)]"
                        }`}
                      />
                      <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                        {pillar.short}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Detail Stage — stretches cleanly to align bottom with Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: 0.08, ease }}
              className="card-bevel flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease }}
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.06em] ${
                        activePillar.accent === "warm"
                          ? "text-[var(--accent-warm)]"
                          : "text-[var(--accent)]"
                      }`}
                    >
                      {activePillar.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {activePillar.detail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                    {activePillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right: Achievements & Certifications Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.44, delay: 0.12, ease }}
            className="card-bevel flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                Achievements &amp; Certifications
              </h3>
              <span className="font-mono text-[11px] text-[var(--accent-warm)]">
                Proof of Work
              </span>
            </div>

            <ul className="divide-y divide-[var(--border-subtle)]">
              {achievements.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.34, delay: idx * 0.05, ease }}
                  className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 self-start rounded-full border px-2.5 py-0.5 font-mono text-[10px] sm:self-center ${
                      idx % 2 === 0
                        ? "border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                    }`}
                  >
                    {item.tag}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3.5">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>{cert.title}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
