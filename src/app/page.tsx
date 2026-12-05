import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ProjectModal } from "@/components/ProjectModal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResumeModal } from "@/components/ResumeModal";
import { ScrollTopButton } from "@/components/ScrollTopButton";
import { ToastBanner } from "@/components/ToastBanner";
import { TopNav } from "@/components/TopNav";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Subtle matte surface grain */}
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
      />
      <TopNav />
      <CommandPalette />
      <ProjectModal />
      <ResumeModal />
      <ToastBanner />
      <ScrollTopButton />
      <main id="main-content" className="mx-auto max-w-5xl px-5 sm:px-6">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
