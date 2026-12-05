"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ProjectItem } from "@/data/portfolio";

interface AppContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  activeProject: ProjectItem | null;
  setActiveProject: (project: ProjectItem | null) => void;
  resumeOpen: boolean;
  setResumeOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside Providers");
  }
  return ctx;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setActiveProject(null);
        setResumeOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const hasModal = commandOpen || Boolean(activeProject) || resumeOpen;
    document.body.style.overflow = hasModal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [commandOpen, activeProject, resumeOpen]);

  return (
    <AppContext.Provider
      value={{
        commandOpen,
        setCommandOpen,
        activeProject,
        setActiveProject,
        resumeOpen,
        setResumeOpen,
        toastMessage,
        showToast,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}
