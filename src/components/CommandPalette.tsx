"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Hash,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: "hash" | "copy" | "external";
  onSelect: () => void;
}

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    setActiveProject,
    setResumeOpen,
    showToast,
  } = useAppContext();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const items: CommandAction[] = [
      {
        id: "nav-top",
        group: "Navigate",
        label: "Go to Home",
        hint: "#top",
        icon: "hash",
        onSelect: () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setCommandOpen(false);
        },
      },
      {
        id: "nav-work",
        group: "Navigate",
        label: "Go to Featured Projects",
        hint: "#work",
        icon: "hash",
        onSelect: () => {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          setCommandOpen(false);
        },
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Go to Arsenal (Stack & Education)",
        hint: "#experience",
        icon: "hash",
        onSelect: () => {
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" });
          setCommandOpen(false);
        },
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "Go to Know Me As Developer",
        hint: "#about",
        icon: "hash",
        onSelect: () => {
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" });
          setCommandOpen(false);
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Go to Let's Work Together",
        hint: "#contact",
        icon: "hash",
        onSelect: () => {
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
          setCommandOpen(false);
        },
      },
      ...portfolioData.projects.map((project) => ({
        id: `project-${project.id}`,
        group: "Projects",
        label: `Open ${project.title}`,
        hint: `${project.year} · Modal`,
        icon: "hash" as const,
        onSelect: () => {
          setCommandOpen(false);
          setActiveProject(project);
        },
      })),
      {
        id: "action-copy-email",
        group: "Actions",
        label: copied ? "Email copied to clipboard" : "Copy email address",
        hint: portfolioData.profile.email,
        icon: "copy",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.profile.email);
            setCopied(true);
            showToast(`Copied ${portfolioData.profile.email}`);
            window.setTimeout(() => {
              setCopied(false);
              setCommandOpen(false);
            }, 500);
          } catch {
            setCommandOpen(false);
          }
        },
      },
      {
        id: "action-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: portfolioData.profile.githubHandle,
        icon: "external",
        onSelect: () => {
          window.open(
            portfolioData.profile.githubUrl,
            "_blank",
            "noopener,noreferrer"
          );
          setCommandOpen(false);
        },
      },
      {
        id: "action-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com/in/dakshdhok-36805732b",
        icon: "external",
        onSelect: () => {
          window.open(
            portfolioData.profile.linkedinUrl,
            "_blank",
            "noopener,noreferrer"
          );
          setCommandOpen(false);
        },
      },
      {
        id: "action-leetcode",
        group: "Links",
        label: "Open LeetCode Profile",
        hint: "150+ solved",
        icon: "external",
        onSelect: () => {
          window.open(
            portfolioData.profile.leetcodeUrl,
            "_blank",
            "noopener,noreferrer"
          );
          setCommandOpen(false);
        },
      },
      {
        id: "action-codechef",
        group: "Links",
        label: "Open CodeChef Profile",
        hint: "daksh_d18",
        icon: "external",
        onSelect: () => {
          window.open(
            portfolioData.profile.codechefUrl,
            "_blank",
            "noopener,noreferrer"
          );
          setCommandOpen(false);
        },
      },
      {
        id: "action-resume",
        group: "Links",
        label: "Preview Resume PDF",
        hint: "Modal",
        icon: "external",
        onSelect: () => {
          setCommandOpen(false);
          setResumeOpen(true);
        },
      },
    ];
    return items;
  }, [copied, setActiveProject, setCommandOpen, setResumeOpen, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  }

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 px-4 pt-[16vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-faint)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, section, or action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching commands.
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors duration-100 ${
                            isActive
                              ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {item.icon === "hash" && (
                              <Hash className="h-3.5 w-3.5 text-[var(--accent)]" />
                            )}
                            {item.icon === "copy" &&
                              (copied ? (
                                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                              ))}
                            {item.icon === "external" && (
                              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                            )}
                            <span className="font-medium text-[var(--text-primary)]">
                              {item.label}
                            </span>
                          </span>
                          {item.hint && (
                            <span className="font-mono text-[11px] text-[var(--text-faint)]">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
