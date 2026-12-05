"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

function isConfiguredUrl(value: string): boolean {
  return Boolean(
    value &&
      !value.startsWith("[") &&
      (/^https?:\/\//i.test(value) || value.startsWith("/"))
  );
}

export function ContactSection() {
  const { profile, contact } = portfolioData;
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
    } catch {
      setCopied(false);
    }
  }

  const links = [
    { label: "GitHub", href: profile.githubUrl },
    { label: "LinkedIn", href: profile.linkedinUrl },
    { label: "LeetCode", href: profile.leetcodeUrl },
    { label: "CodeChef", href: profile.codechefUrl },
    { label: "Resume", href: profile.resumeUrl },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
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
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.75rem]">
          Let&apos;s work{" "}
          <span className="text-[var(--accent-warm)]">together</span>
        </h2>
        <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--text-muted)]">
          {contact.invitation}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 flex flex-col items-start gap-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${profile.email}`}
            className="inline-flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-all duration-150 hover:border-[var(--accent)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:text-sm"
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

          <AnimatePresence>
            {copied && (
              <motion.span
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -4 }}
                transition={{ duration: 0.18 }}
                className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs text-[var(--accent)]"
              >
                Copied to clipboard
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          {links.map((link) =>
            isConfiguredUrl(link.href) ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <span
                key={link.label}
                title={`Set ${link.label} URL (${link.href}) in src/data/portfolio.ts`}
                className="text-[var(--text-muted)] underline decoration-dashed decoration-[var(--accent-warm-border)] underline-offset-4"
              >
                {link.label} ({link.href})
              </span>
            )
          )}
        </div>
      </motion.div>
    </section>
  );
}
