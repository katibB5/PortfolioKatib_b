"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Calendar,
  Wrench,
  Sparkles,
  Award,
  Lightbulb,
} from "lucide-react";
import { ProjectItem, UI_LABELS } from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useTheme();
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setActiveImgIdx((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveImgIdx(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative w-full max-w-5xl max-h-[90vh] theme-glass rounded-[2rem] border border-[var(--border-strong)] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI_LABELS.projects.modal.close)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[var(--bg-primary)]/85 border border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Media Gallery Viewer + Thumbnails */}
            <div className="lg:w-[56%] bg-[var(--bg-secondary)] p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black border border-[var(--border-subtle)] group">
                <img
                  src={project.gallery[activeImgIdx] || project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx(
                          (prev) =>
                            (prev - 1 + project.gallery.length) %
                            project.gallery.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx((prev) => (prev + 1) % project.gallery.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[11px] text-white">
                      {activeImgIdx + 1} / {project.gallery.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {project.gallery.length > 1 && (
                <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                  {project.gallery.map((img, i) => (
                    <button
                      key={`${project.id}-thumb-${i}`}
                      type="button"
                      onClick={() => setActiveImgIdx(i)}
                      className={`relative shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                        i === activeImgIdx
                          ? "border-[var(--accent-1)] scale-105"
                          : "border-[var(--border-subtle)] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${project.title} preview ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Scrollable Metadata Pane */}
            <div className="lg:w-[44%] bg-[var(--bg-primary)] p-5 sm:p-7 overflow-y-auto max-h-[52vh] lg:max-h-[88vh] space-y-5">
              {/* Category + Timeline */}
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-1-soft)] text-[var(--accent-1)] border border-[var(--border-strong)]">
                  {t(UI_LABELS.projects.categories[project.primaryCategory])}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                  {project.timeline}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
                  {project.title}
                </h3>
                <p className="text-[var(--accent-2)] font-medium text-sm mt-1">
                  {t(project.subtitle)}
                </p>
              </div>

              {/* Summary */}
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                {t(project.summary)}
              </p>

              {/* Award / Highlight Callout */}
              {project.award && (
                <div className="rounded-2xl p-3.5 bg-[var(--accent-2-soft)] border border-[var(--border-strong)] flex items-start gap-3">
                  <Award className="w-5 h-5 text-[var(--accent-1)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-2)]">
                      {t(UI_LABELS.projects.modal.highlight)}
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                      {t(project.award)}
                    </div>
                  </div>
                </div>
              )}

              {/* Role & Team Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-1)]" />
                    {t(UI_LABELS.projects.modal.role)}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.role.map((r) => (
                      <span
                        key={r.en}
                        className="text-xs font-medium text-[var(--text-primary)]"
                      >
                        {t(r)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                    <Users className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                    {t(UI_LABELS.projects.modal.team)}
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)]">
                    {t(project.teamSize)}
                  </div>
                </div>
              </div>

              {/* Tools Used */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  <Wrench className="w-3.5 h-3.5 text-[var(--accent-1)]" />
                  {t(UI_LABELS.projects.modal.tools)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* What I Learned */}
              <div className="rounded-2xl bg-[var(--accent-1-soft)] border border-[var(--border-strong)] p-4">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--accent-1)] mb-1.5">
                  <Lightbulb className="w-4 h-4" />
                  {t(UI_LABELS.projects.modal.learned)}
                </div>
                <p className="text-[var(--text-primary)] text-sm leading-relaxed">
                  {t(project.whatILearned)}
                </p>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs text-[var(--accent-2)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
