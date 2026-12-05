"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  const { education, achievements, certifications, about } = portfolioData;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, ease }}
        className="mb-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="text-[var(--accent-warm)]">01 /</span> Technical
          Stack &amp; Education
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
          <span className="text-[var(--accent)]">Arsenal</span>
        </h2>
      </motion.div>

      {/* Technical Stack */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease }}
      >
        <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {about.tools.map((group, idx) => (
            <div
              key={group.category}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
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
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Education Card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease }}
        className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              Education · {education.period}
            </p>
            <h3 className="mt-1 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              {education.degree}
            </h3>
            <p className="mt-0.5 text-sm text-[var(--text-muted)]">
              {education.institution} — {education.university}
            </p>
          </div>
          <div className="shrink-0 self-start rounded-md border border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-warm)]">
            CGPA {education.cgpa}
          </div>
        </div>

        <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-faint)]">
            Relevant Coursework
          </p>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            {education.coursework.join(" · ")}
          </p>
        </div>
      </motion.div>

      {/* Know Me As Developer — About & Achievements */}
      <motion.div
        id="about"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease }}
        className="mt-14 scroll-mt-24 border-t border-[var(--border-subtle)] pt-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="text-[var(--accent-warm)]">02 /</span> About Me
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
          <span className="text-[var(--accent-warm)]">Know Me As</span>{" "}
          Developer
        </h2>

        <div className="mt-4 space-y-3 text-[15px] leading-[1.65] text-[var(--text-muted)]">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-7 flex items-baseline justify-between gap-4">
          <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
            Achievements &amp; Certifications
          </h3>
          <span className="font-mono text-[11px] text-[var(--accent-warm)]">
            Proof of Work
          </span>
        </div>

        <ul className="mt-3.5 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {achievements.map((item, idx) => (
            <li
              key={item.title}
              className="flex flex-col gap-1.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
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
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{cert.title}</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
