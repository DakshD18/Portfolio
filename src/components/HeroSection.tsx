"use client";

import { ArrowDownRight, ArrowUpRight, FileText, Mail, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

const ease = [0.22, 1, 0.36, 1] as const;

const ROTATING_LINES = [
  "Building Agentic AI & Hybrid RAG Systems",
  "Shipping Full-Stack Web & Mobile Products",
  "250+ Problems Solved on LeetCode & CodeChef",
];

type TerminalTab = "whoami" | "stack" | "focus";

const TERMINAL_TABS: TerminalTab[] = ["whoami", "stack", "focus"];

const TERMINAL_CONTENT: Record<
  TerminalTab,
  { command: string; lines: { key: string; value: string; accent?: "teal" | "warm" }[] }
> = {
  whoami: {
    command: "cat profile.json",
    lines: [
      { key: "role", value: "Computer Engineering · 3rd Year", accent: "teal" },
      { key: "city", value: "Pune, Maharashtra, India" },
      { key: "college", value: "PCCOER, Pune", accent: "warm" },
    ],
  },
  stack: {
    command: "ls ./core-stack",
    lines: [
      { key: "web", value: "React · Next.js · Django · FastAPI", accent: "teal" },
      { key: "ai", value: "Gemini ReAct · pgvector RAG · XGBoost", accent: "warm" },
      { key: "lang", value: "TypeScript · Python · C++ · Java" },
    ],
  },
  focus: {
    command: "git status --now",
    lines: [
      { key: "building", value: "Agentic code & inventory tooling", accent: "teal" },
      { key: "solving", value: "Graphs, DP & System Design", accent: "warm" },
      { key: "status", value: "Open to SWE & AI Internships" },
    ],
  },
};

export function HeroSection() {
  const { profile } = portfolioData;
  const { setResumeOpen } = useAppContext();
  const [tick, setTick] = useState(0);
  const [istTime, setIstTime] = useState<string>("");

  // Synchronized 4-second rotation for both the headline ticker and terminal tabs
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % ROTATING_LINES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    function updateClock() {
      const formatted = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setIstTime(`${formatted} IST`);
    }
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const lineIndex = tick % ROTATING_LINES.length;
  const tab = TERMINAL_TABS[tick % TERMINAL_TABS.length];

  const hasValidEmail =
    profile.email.includes("@") && !profile.email.startsWith("[");
  const emailHref = hasValidEmail ? `mailto:${profile.email}` : "#contact";

  return (
    <section
      id="top"
      className="relative scroll-mt-24 overflow-hidden border-b border-[var(--border-subtle)] pt-10 pb-12 sm:pt-12 sm:pb-14"
    >
      {/* Subtle architectural dot grid behind hero */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-x-0 -top-6 h-96 opacity-80"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.98fr] lg:gap-10">
        {/* Left Column: Editorial Intro */}
        <div>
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
            className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl sm:leading-[1.08]"
          >
            <span className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-warm)] sm:text-sm">
              Hello, I&apos;m
            </span>
            <span>Daksh </span>
            <span className="text-[var(--accent)]">Dhok</span>
          </motion.h1>

          {/* Dynamic animated focus ticker (4s synchronized) */}
          <div className="mt-4 h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROTATING_LINES[lineIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease }}
                className="font-mono text-xs text-[var(--accent)] sm:text-sm"
              >
                &gt; {ROTATING_LINES[lineIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.12, ease }}
            className="mt-3 max-w-xl text-[15.5px] leading-[1.65] text-[var(--text-muted)] sm:text-base"
          >
            {profile.headlineIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={profile.primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] shadow-sm transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>{profile.primaryCtaLabel}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-warm-border)] hover:text-[var(--accent-warm)] active:scale-[0.98]"
            >
              <FileText className="h-4 w-4 text-[var(--accent-warm)]" />
              <span>Preview Resume</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.24, ease }}
            className="mt-5 flex flex-wrap items-center gap-4 text-sm"
          >
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>

            <a
              href={emailHref}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent-warm)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Mail</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Auto-cycling Engineer Workbench + Symmetric Bottom Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.14, ease }}
          className="grid grid-cols-2 gap-3"
        >
          {/* Interactive + Auto-Scrolling Terminal Bento Card */}
          <div className="card-bevel col-span-2 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>daksh@pune ~</span>
              </div>

              <div className="flex items-center gap-1">
                {TERMINAL_TABS.map((key, idx) => {
                  const active = tab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTick(idx)}
                      className={`relative cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        active
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-faint)] hover:text-[var(--text-muted)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-term-tab"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]"
                        />
                      )}
                      <span className="relative z-10">{key}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 font-mono text-xs">
              <div className="min-h-[96px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease }}
                  >
                    <p className="text-[11px] text-[var(--text-faint)]">
                      <span className="text-[var(--accent)]">$</span>{" "}
                      {TERMINAL_CONTENT[tab].command}
                    </p>
                    <dl className="mt-2.5 space-y-1.5">
                      {TERMINAL_CONTENT[tab].lines.map((row) => (
                        <div
                          key={row.key}
                          className="grid grid-cols-[72px_1fr] gap-2"
                        >
                          <dt className="text-[var(--text-faint)]">
                            {row.key}:
                          </dt>
                          <dd
                            className={
                              row.accent === "teal"
                                ? "text-[var(--accent)]"
                                : row.accent === "warm"
                                  ? "text-[var(--accent-warm)]"
                                  : "text-[var(--text-primary)]"
                            }
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-[10px] text-[var(--text-faint)]">
                <span>Auto-cycles every 4s · click tabs</span>
                <span>{istTime || "Pune · IST"}</span>
              </div>
            </div>
          </div>

          {/* Bottom Row: 250+ LeetCode & CodeChef + GitHub */}
          <a
            href={profile.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-bevel group flex min-h-[104px] flex-col justify-between rounded-xl border border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-warm)]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-lg font-semibold tracking-tight text-[var(--accent-warm)]">
                250+
              </p>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-warm)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="font-mono text-[11px] leading-snug text-[var(--text-primary)]">
              LeetCode &amp; CodeChef
            </p>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-bevel group flex min-h-[104px] flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-base font-semibold tracking-tight text-[var(--accent)]">
                GitHub
              </p>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
            </div>
            <p className="font-mono text-[11px] leading-snug text-[var(--text-muted)]">
              {profile.githubHandle}
            </p>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
