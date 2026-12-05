"use client";

import { ArrowUpRight, Download, FileText, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

export function ResumeModal() {
  const { resumeOpen, setResumeOpen } = useAppContext();
  const { profile } = portfolioData;

  return (
    <AnimatePresence>
      {resumeOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            key="resume-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[var(--accent)]" />
                <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                  Daksh_Dhok_Resume.pdf
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <a
                  href={profile.resumeUrl}
                  download="Daksh_Dhok_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 py-1.5 font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>New Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-warm-border)] hover:text-[var(--accent-warm)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#1a1a1a]">
              <iframe
                src={profile.resumeUrl}
                title="Daksh Dhok Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
