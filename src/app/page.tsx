"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import CreationCover from "@/components/CreationCover";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationAndToolsSection from "@/components/EducationAndToolsSection";
import HowIWorkAndBeyondSection from "@/components/HowIWorkAndBeyondSection";
import {
  ResumeSection,
  FooterSection,
} from "@/components/ResumeAndFooterSection";
import ExteriorDepthWalk, {
  DepthChamber,
} from "@/components/ExteriorDepthWalk";
import CreatorBrainwaveWalk from "@/components/CreatorBrainwaveWalk";
import ProjectModal from "@/components/ProjectModal";
import CommandPalette from "@/components/CommandPalette";
import ThemeAtmosphere from "@/components/ThemeAtmosphere";
import ThemeTransitionOverlay from "@/components/ThemeTransitionOverlay";
import FloatingControls from "@/components/FloatingControls";
import { useTheme } from "@/context/LanguageContext";
import { ProjectItem } from "@/data/portfolio";

export default function HomePage() {
  const { theme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [commandOpen, setCommandOpen] = useState(false);

  const chambers: DepthChamber[] = [
    {
      id: "hero",
      numeral: "I",
      labelEn: "Threshold",
      labelTh: "แนะนำตัว",
      node: <HeroSection onOpenCommand={() => setCommandOpen(true)} />,
    },
    {
      id: "projects",
      numeral: "II",
      labelEn: "Projects",
      labelTh: "ผลงาน",
      node: (
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />
      ),
    },
    {
      id: "achievements",
      numeral: "III",
      labelEn: "Awards",
      labelTh: "รางวัล",
      node: (
        <AchievementsSection onSelectProject={(p) => setSelectedProject(p)} />
      ),
    },
    {
      id: "tools",
      numeral: "IV",
      labelEn: "Atelier",
      labelTh: "เครื่องมือ",
      node: <EducationAndToolsSection />,
    },
    {
      id: "beyond",
      numeral: "V",
      labelEn: "Beyond",
      labelTh: "นอกเหนือจากงาน",
      node: <HowIWorkAndBeyondSection />,
    },
    {
      id: "resume",
      numeral: "VI",
      labelEn: "Resume",
      labelTh: "เรซูเม่",
      node: <ResumeSection />,
    },
    {
      id: "contact",
      numeral: "VII",
      labelEn: "Contact",
      labelTh: "ติดต่อ",
      node: <FooterSection />,
    },
  ];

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
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative transition-colors duration-500">
      {/* Safe Background Atmosphere Layer (z-0, never transforms root wrapper) */}
      <ThemeAtmosphere />

      {/* Floating Navbar (hidden on full-screen cover, reveals smoothly upon scroll) */}
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      {/* 100vh Dedicated Full-Screen Entry Cover: "The Creation of Katib" */}
      <CreationCover />

      {/* Theme 1: Z-Depth Corridor | Theme 2: Diagonal Brainwave Canvas | Theme 3: Flashlight Vertical Flow */}
      {theme === "exterior" ? (
        <ExteriorDepthWalk chambers={chambers} />
      ) : theme === "creator" ? (
        <CreatorBrainwaveWalk chambers={chambers} />
      ) : (
        <>
          {chambers.map((c) => (
            <React.Fragment key={c.id}>{c.node}</React.Fragment>
          ))}
        </>
      )}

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
