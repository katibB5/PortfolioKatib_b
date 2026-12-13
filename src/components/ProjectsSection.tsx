"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  UI_LABELS,
} from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";
import BrainwaveSection from "@/components/BrainwaveSection";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Character Design",
  "Game Design",
  "2D & 3D",
  "Other",
];

export default function ProjectsSection({
  onSelectProject,
}: ProjectsSectionProps) {
  const { theme, t } = useTheme();
  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);

  // Auto-advance 3D Coverflow carousel
  useEffect(() => {
    if (isPaused || featuredProjects.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredProjects.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, featuredProjects.length]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const visibleProjects =
    selectedCategory === "All" && !showAll
      ? filteredProjects.slice(0, 3)
      : filteredProjects;

  const hiddenCount =
    selectedCategory === "All" && !showAll
      ? Math.max(0, filteredProjects.length - 3)
      : 0;

  const getOffset = (idx: number) => {
    const len = featuredProjects.length;
    let diff = idx - activeSlide;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  // Theme-specific card entrance (Theta gentle zoom / Beta dip-rise / Clean fade)
  const cardInitial =
    theme === "exterior"
      ? { opacity: 0, scale: 0.96, y: 14 }
      : theme === "creator"
      ? { opacity: 0, y: 24, rotate: -0.6 }
      : { opacity: 0, y: 14 };

  const cardAnimate = { opacity: 1, scale: 1, y: 0, rotate: 0 };

  return (
    <section
      id="projects"
      className="band-primary relative z-10 py-24 px-5 sm:px-8 overflow-hidden"
    >
      <div className="theme-divider absolute top-0 inset-x-0" />

      <BrainwaveSection index={1} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: theme === "exterior" ? 0.65 : 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--accent-1-soft)] border border-[var(--border-strong)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-1)] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {t(UI_LABELS.projects.featuredTag)}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            {t(UI_LABELS.projects.title)}
          </h2>
          {t(UI_LABELS.projects.subtitle) && (
            <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-3 leading-relaxed">
              {t(UI_LABELS.projects.subtitle)}
            </p>
          )}
        </motion.div>

        {/* Featured 3D Coverflow Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mb-16"
        >
          <div
            className="relative h-[340px] sm:h-[420px] flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {featuredProjects.map((project, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isVisible = abs <= 2;
              if (!isVisible) return null;

              const isCenter = offset === 0;
              const translateX = offset * 240;
              const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.68;
              const rotateY = offset * -18;
              const zIndex = 30 - abs * 10;
              const opacity = isCenter ? 1 : abs === 1 ? 0.7 : 0.3;

              return (
                <motion.div
                  key={project.id}
                  animate={{
                    x: translateX,
                    scale,
                    rotateY,
                    opacity,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  style={{ zIndex, transformStyle: "preserve-3d" }}
                  onClick={() =>
                    isCenter ? onSelectProject(project) : setActiveSlide(idx)
                  }
                  className={`absolute w-[88vw] max-w-[600px] h-[300px] sm:h-[370px] rounded-[2rem] overflow-hidden cursor-pointer border-2 transition-shadow ${
                    isCenter
                      ? "border-[var(--accent-1)] shadow-2xl"
                      : "border-[var(--border-subtle)] shadow-xl"
                  }`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Dark Bottom Overlay (always dark so photo overlay caption is high contrast) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  {/* Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/60 border border-[var(--accent-1)] text-white backdrop-blur-md mb-2.5">
                        {t(UI_LABELS.projects.categories[project.primaryCategory])}
                      </span>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-slate-200 text-xs sm:text-sm mt-1 line-clamp-1 max-w-md">
                        {t(project.subtitle)}
                      </p>
                    </div>

                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-1)] text-[var(--accent-1-fg)] font-display font-bold text-xs sm:text-sm transition-all shadow-[var(--shadow-accent)]"
                      >
                        <span>{t(UI_LABELS.projects.viewProject)}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Carousel Controls: Arrows + Dots */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) =>
                    (prev - 1 + featuredProjects.length) %
                    featuredProjects.length
                )
              }
              aria-label="Previous featured project"
              className="w-10 h-10 rounded-full theme-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {featuredProjects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide ${idx + 1}: ${p.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? "w-8 bg-[var(--accent-1)]"
                      : "w-2 bg-[var(--border-strong)] opacity-45 hover:opacity-80"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % featuredProjects.length)
              }
              aria-label="Next featured project"
              className="w-10 h-10 rounded-full theme-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(cat)).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`spirit-hover px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  isActive
                    ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)] border-[var(--accent-1)] font-bold shadow-[var(--shadow-accent)]"
                    : "bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t(UI_LABELS.projects.categories[cat])}
                <span
                  className={`ml-1.5 font-mono text-[11px] ${
                    isActive ? "opacity-80" : "text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stacked Horizontal Project List Cards */}
        <div className="space-y-5">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={cardInitial}
              whileInView={cardAnimate}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              onClick={() => onSelectProject(project)}
              className="theme-card rounded-3xl p-5 sm:p-7 cursor-pointer group grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Left Text Info */}
              <div className="md:col-span-7 lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[var(--accent-1-soft)] text-[var(--accent-1)] border border-[var(--border-strong)]">
                    {t(UI_LABELS.projects.categories[project.primaryCategory])}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[var(--accent-2)] text-sm font-medium mt-0.5">
                    {t(project.subtitle)}
                  </p>
                </div>

                <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-2">
                  {t(project.summary)}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {project.role.map((r) => (
                    <span
                      key={r.en}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-[var(--accent-2-soft)] text-[var(--accent-2)] border border-[var(--border-subtle)]"
                    >
                      {t(r)}
                    </span>
                  ))}
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-[var(--surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Thumbnail Preview */}
              <div className="md:col-span-5 lg:col-span-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] transition-all">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white flex items-center gap-1">
                    <span>{t(UI_LABELS.projects.viewProject)}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View More / Show Less Button */}
        {selectedCategory === "All" && PROJECTS.length > 3 && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="spirit-hover px-6 py-3 rounded-full theme-glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] font-display font-semibold text-sm transition-all"
            >
              {showAll
                ? t(UI_LABELS.projects.showLess)
                : `${t(UI_LABELS.projects.viewMore)} (${hiddenCount})`}
            </button>
          </div>
        )}
      </BrainwaveSection>
    </section>
  );
}
