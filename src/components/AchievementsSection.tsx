"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Trophy } from "lucide-react";
import {
  ACHIEVEMENTS,
  PROJECTS,
  ProjectItem,
  UI_LABELS,
} from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";
import BrainwaveSection from "@/components/BrainwaveSection";

interface AchievementsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function AchievementsSection({
  onSelectProject,
}: AchievementsSectionProps) {
  const { theme, t } = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(idx, ACHIEVEMENTS.length - 1));
    setActiveIndex(clamped);
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 16,
        behavior: "smooth",
      });
    }
  };

  const cardInitial =
    theme === "exterior"
      ? { opacity: 0, scale: 0.96, y: 14 }
      : theme === "creator"
      ? { opacity: 0, y: 22, rotate: 0.5 }
      : { opacity: 0, y: 14 };

  return (
    <section
      id="achievements"
      className="band-secondary relative z-10 py-24 px-5 sm:px-8"
    >
      <div className="theme-divider absolute top-0 inset-x-0" />

      <BrainwaveSection index={2} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-2-soft)] border border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-2)] mb-3">
              <Trophy className="w-3.5 h-3.5" />
              MILESTONES & JAMS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              {t(UI_LABELS.achievements.title)}
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-2.5">
              {t(UI_LABELS.achievements.subtitle)}
            </p>
          </div>

          {/* Desktop Prev / Next Arrows */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              aria-label="Previous achievement"
              className="w-10 h-10 rounded-full theme-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              aria-label="Next achievement"
              className="w-10 h-10 rounded-full theme-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Scrollable Cards */}
        <div
          ref={scrollRef}
          onScroll={(e) => {
            const container = e.currentTarget;
            const approxWidth = container.scrollWidth / ACHIEVEMENTS.length;
            if (approxWidth > 0) {
              setActiveIndex(Math.round(container.scrollLeft / approxWidth));
            }
          }}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const linked = item.linkedProjectId
              ? PROJECTS.find((p) => p.id === item.linkedProjectId)
              : undefined;

            return (
              <motion.div
                key={item.id}
                initial={cardInitial}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="snap-start shrink-0 w-[84vw] sm:w-[360px] theme-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Type + Date */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[var(--accent-2-soft)] text-[var(--accent-2)] border border-[var(--border-subtle)]">
                      {t(item.type)}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.date}
                    </span>
                  </div>

                  {/* Award Callout */}
                  <h3 className="font-display font-bold text-xl text-[var(--accent-1)] leading-snug">
                    {t(item.award)}
                  </h3>
                  <div className="text-[var(--text-primary)] font-semibold text-sm mt-1">
                    {t(item.event)}
                  </div>

                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mt-3">
                    {t(item.description)}
                  </p>
                </div>

                {/* Cross-Link to Project Detail Modal */}
                {linked && (
                  <div className="pt-5 mt-5 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(linked)}
                      className="spirit-hover inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent-1)] transition-colors group"
                    >
                      <span>
                        {t(UI_LABELS.achievements.viewProject)} — {linked.title}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Pagination Dots + Mobile Swipe Hint */}
        <div className="mt-4 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Achievement ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-7 bg-[var(--accent-1)]"
                    : "w-2 bg-[var(--border-strong)] opacity-45 hover:opacity-80"
                }`}
              />
            ))}
          </div>
          <span className="sm:hidden font-mono text-[11px] text-[var(--text-muted)]">
            {t(UI_LABELS.achievements.swipeHint)}
          </span>
        </div>
      </BrainwaveSection>
    </section>
  );
}
