"use client";

import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { profile } = portfolioData;
  const [portraitFailed, setPortraitFailed] = useState(false);

  const hasValidEmail =
    profile.email.includes("@") && !profile.email.startsWith("[");
  const emailHref = hasValidEmail ? `mailto:${profile.email}` : "#contact";
  const showPortraitImage = Boolean(profile.portrait.src) && !portraitFailed;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-14 pb-14 sm:pt-20 sm:pb-16"
    >
      {/* Subtle architectural dot grid behind hero */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-x-0 -top-6 h-80 opacity-80"
      />

      <div className="relative flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-warm)] opacity-55" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-warm)]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
              {profile.status}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.06, ease }}
            className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2.65rem] sm:leading-[1.12]"
          >
            <span className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-warm)] sm:text-sm">
              Hello, I&apos;m
            </span>
            <span>Daksh </span>
            <span className="text-[var(--accent)]">Dhok</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.12, ease }}
            className="mt-4 text-[15.5px] leading-[1.65] text-[var(--text-muted)] sm:text-[16.5px]"
          >
            {profile.headlineIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <a
              href={profile.primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] shadow-sm transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>{profile.primaryCtaLabel}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <div className="flex items-center gap-4 text-sm">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <span>{profile.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>

              <a
                href={emailHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent-warm)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-warm)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{profile.email}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Small, natural portrait slot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.48, delay: 0.14, ease }}
          className="shrink-0"
        >
          {showPortraitImage ? (
            <figure className="w-20 sm:w-24">
              <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:scale-[1.02]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.portrait.src ?? ""}
                  alt={profile.portrait.alt}
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ) : (
            <div
              aria-label="Optional portrait photo slot"
              title="Add a photo at public/images/portrait.jpg and update src in src/data/portfolio.ts"
              className="flex aspect-[4/5] w-20 flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 text-center shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-[var(--accent-warm)] sm:w-24"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Photo
              </span>
              <span className="mt-0.5 font-mono text-[9px] text-[var(--text-faint)]">
                4:5 slot
              </span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Compact editorial highlights strip from resume */}
      <motion.dl
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.24, ease }}
        className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {profile.highlights.map((item, idx) => (
          <div
            key={item.label}
            className="flex items-baseline justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:block"
          >
            <dt
              className={`font-mono text-sm font-semibold tracking-tight ${
                idx === 1 ? "text-[var(--accent-warm)]" : "text-[var(--accent)]"
              }`}
            >
              {item.value}
            </dt>
            <dd className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              {item.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
