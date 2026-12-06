"use client";

import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

export function ContactSection() {
  const { profile, contact } = portfolioData;
  const { setResumeOpen, showToast } = useAppContext();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = profile.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      showToast(`Copied ${profile.email} to clipboard`);
    } catch {
      setCopied(false);
    }
  }

  const socialTiles = [
    { label: "GitHub", sub: "@DakshD18", href: profile.githubUrl },
    { label: "LinkedIn", sub: "Profile", href: profile.linkedinUrl },
    { label: "LeetCode", sub: "150+ Solved", href: profile.leetcodeUrl },
    { label: "CodeChef", sub: "100+ Solved", href: profile.codechefUrl },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-11 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.95fr] lg:items-center">
        {/* Left: Invitation + Email Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
            <span className="text-[var(--accent-warm)]">04 /</span> Looking for
            my next opportunity
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
            Let&apos;s work{" "}
            <span className="text-[var(--accent-warm)]">together</span>
          </h2>
          <p className="mt-3 max-w-md text-[15.5px] leading-[1.6] text-[var(--text-muted)]">
            {contact.invitation}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${profile.email}`}
              className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-all duration-150 hover:border-[var(--accent)] active:scale-[0.98] sm:text-sm"
            >
              <span>{profile.email}</span>
              <span className="inline-flex items-center gap-1.5 border-l border-[var(--border-subtle)] pl-2.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-1 text-[var(--accent)]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right: 2D Connect Bento Grid */}
        <div className="grid grid-cols-2 gap-3">
          {socialTiles.map((tile, idx) => (
            <motion.a
              key={tile.label}
              href={tile.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {tile.label}
                </span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    idx % 2 === 0
                      ? "text-[var(--accent)]"
                      : "text-[var(--accent-warm)]"
                  }`}
                />
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                {tile.sub}
              </p>
            </motion.a>
          ))}

          <motion.button
            type="button"
            onClick={() => setResumeOpen(true)}
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.4,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group col-span-2 flex cursor-pointer items-center justify-between rounded-xl border border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-warm)]"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-[var(--accent-warm)]" />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Resume PDF
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Click to open preview modal or download
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent-warm)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
