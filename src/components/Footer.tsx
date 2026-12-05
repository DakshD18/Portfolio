"use client";

import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

export function Footer() {
  const { footer } = portfolioData;
  const { setCommandOpen } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-mono">
          © {currentYear} {footer.copyrightName}
        </p>

        <div className="flex items-center gap-4 font-mono text-[var(--text-faint)]">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden cursor-pointer items-center gap-1.5 text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)] sm:inline-flex"
          >
            <span>Press</span>
            <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-primary)]">
              ⌘K
            </kbd>
            <span>to jump</span>
          </button>
          <span className="hidden text-[var(--border-strong)] sm:inline">·</span>
        </div>
      </div>
    </footer>
  );
}
