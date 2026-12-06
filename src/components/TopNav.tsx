"use client";

import { Command, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useAppContext } from "./Providers";

export function TopNav() {
  const { profile, navigation } = portfolioData;
  const { setCommandOpen } = useAppContext();
  const [activeSection, setActiveSection] = useState<string>("#top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  function handleMobileNavClick(href: string) {
    setActiveSection(href);
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Hairline duotone scroll progress bar */}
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

      <div className="mx-auto max-w-5xl px-4 pt-2.5 sm:px-6 sm:pt-3">
        <div
          className={`flex items-center justify-between rounded-full border px-3.5 py-2 transition-all duration-200 backdrop-blur-md sm:px-4 ${
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--bg-nav)] shadow-[var(--shadow-card)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-nav)]"
          }`}
        >
          <a
            href="#top"
            onClick={() => handleMobileNavClick("#top")}
            className="flex items-center gap-2 text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />
            </span>
            <span>{profile.name}</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-1">
                {navigation.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setActiveSection(item.href)}
                        className={`relative rounded-full px-3 py-1 text-sm font-medium transition-colors duration-150 ${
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

          {/* Mobile Burger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.14 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.14 }}
                  >
                    <Menu className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Animated Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              key="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-2xl md:hidden"
            >
              <ul className="space-y-1">
                {navigation.map((item, idx) => {
                  const isActive = activeSection === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.16 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => handleMobileNavClick(item.href)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[10px] text-[var(--text-faint)]">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
