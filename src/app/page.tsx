"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import CreationCover from "@/components/CreationCover";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationAndToolsSection from "@/components/EducationAndToolsSection";
import HowIWorkAndBeyondSection from "@/components/HowIWorkAndBeyondSection";
import ResumeAndFooterSection from "@/components/ResumeAndFooterSection";
import ProjectModal from "@/components/ProjectModal";
import CommandPalette from "@/components/CommandPalette";
import ThemeAtmosphere from "@/components/ThemeAtmosphere";
import ThemeTransitionOverlay from "@/components/ThemeTransitionOverlay";
import FloatingControls from "@/components/FloatingControls";
import { ProjectItem } from "@/data/portfolio";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [commandOpen, setCommandOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-clip transition-colors duration-500">
      {/* Safe Background Atmosphere Layer (z-0, never transforms root wrapper) */}
      <ThemeAtmosphere />

      {/* Floating Navbar (hidden on full-screen cover, reveals smoothly upon scroll) */}
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      {/* 100vh Dedicated Full-Screen Entry Cover: "The Creation of Katib" */}
      <CreationCover />

      {/* Existing Hero Section ("HI! I'm Katib", tags, CTA) + Rest of Portfolio */}
      <HeroSection onOpenCommand={() => setCommandOpen(true)} />

      <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

      <AchievementsSection onSelectProject={(p) => setSelectedProject(p)} />

      <EducationAndToolsSection />

      <HowIWorkAndBeyondSection />

      <ResumeAndFooterSection />

      {/* Floating Chibi Theme Switcher + Corner Audio Toggle */}
      <FloatingControls />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Framer Motion Theme Transition Overlay */}
      <ThemeTransitionOverlay />
    </main>
  );
}
