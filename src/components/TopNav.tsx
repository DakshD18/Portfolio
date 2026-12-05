"use client";

import { Command } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

export function TopNav() {
  const { profile, navigation } = portfolioData;
  const { setCommandOpen } = useAppContext();
  const [activeSection, setActiveSection] = useState<string>("#top");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 18);
      if (y < 100) {
        setActiveSection("#top");
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["top", "work", "experience", "about", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) {
          setActiveSection("#top");
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {/* Hairline duotone scroll progress bar (Forest Green -> Burnt Orange) */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%",
          background:
            "linear-gradient(90deg, var(--accent) 0%, var(--accent-warm) 100%)",
        }}
        className="h-[2.5px] w-full"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-200 backdrop-blur-md ${
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--bg-nav)] shadow-[var(--shadow-card)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-nav)]"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />
            </span>
            <span>{profile.name}</span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-0.5 sm:gap-1">
                {navigation.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setActiveSection(item.href)}
                        className={`relative rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150 sm:px-3 sm:text-sm ${
                          isActive
                            ? "text-[var(--text-primary)]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-nav-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                          />
                        )}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ml-1 flex items-center border-l border-[var(--border-subtle)] pl-2">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open quick command palette"
                title="Quick navigation (⌘K)"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent-warm-border)] hover:text-[var(--accent-warm)]"
              >
                <Command className="h-3 w-3" />
                <span>K</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
