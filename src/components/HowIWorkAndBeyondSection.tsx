"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Workflow, Sparkles } from "lucide-react";
import {
  BEYOND_ITEMS,
  BeyondItem,
  HOW_I_WORK,
  INTEREST_PILLS,
  UI_LABELS,
} from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";

function BeyondPhotoCard({ item }: { item: BeyondItem }) {
  const { t } = useTheme();
  const [imgIdx, setImgIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (item.images.length <= 1) return;
    const timer = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % item.images.length);
    }, 4400);
    return () => clearInterval(timer);
  }, [item.images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      onClick={() => setExpanded((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
      className="spirit-hover relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer border-2 border-[var(--border-subtle)] hover:border-[var(--accent-1)] transition-all shadow-xl group"
    >
      {/* Background Image */}
      <img
        src={item.images[imgIdx]}
        alt={t(item.title)}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      {/* Dark Gradient Overlay for high-contrast story text across all 3 themes */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

      {/* Top Row: Frosted Year Pill + Circular Org Badge */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-xs text-white">
          {item.year}
        </span>
        <span className="w-10 h-10 rounded-full bg-black/80 backdrop-blur-md border border-[var(--accent-1)] flex items-center justify-center font-mono font-bold text-[11px] text-[var(--accent-1)]">
          {item.orgBadge}
        </span>
      </div>

      {/* Bottom Story Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-2">
        <div className="font-mono text-[11px] text-slate-300 uppercase tracking-wider">
          {t(item.role)}
        </div>
        <h3 className="font-display font-bold text-xl text-white leading-snug">
          {t(item.title)}
        </h3>
        <p
          className={`text-slate-200 text-xs sm:text-sm leading-relaxed transition-all ${
            expanded ? "line-clamp-none" : "line-clamp-2"
          }`}
        >
          {t(item.description)}
        </p>

        {/* Tap Hint + Photo Cycle Indicator Bars */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] text-[var(--accent-1)] uppercase tracking-wider">
            {expanded
              ? t(UI_LABELS.beyond.tapToCollapse)
              : t(UI_LABELS.beyond.tapToExpand)}
          </span>
          <div className="flex items-center gap-1.5">
            {item.images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === imgIdx ? "w-6 bg-[var(--accent-1)]" : "w-2 bg-white/35"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HowIWorkAndBeyondSection() {
  const { theme, t } = useTheme();

  // Sharp Gamma entrance on bottom sections in Theme 2; calm Theta zoom in Theme 1
  const cardInitial =
    theme === "exterior"
      ? { opacity: 0, scale: 0.96, y: 14 }
      : theme === "creator"
      ? { opacity: 0, y: 26, skewX: -1 }
      : { opacity: 0, y: 14 };

  return (
    <>
      {/* HOW I WORK SECTION */}
      <section
        id="how-i-work"
        className="band-primary relative z-10 py-24 px-5 sm:px-8"
      >
        <div className="theme-divider absolute top-0 inset-x-0" />

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={cardInitial}
            whileInView={{ opacity: 1, scale: 1, y: 0, skewX: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: theme === "creator" ? 0.32 : 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-1-soft)] border border-[var(--border-strong)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-1)] mb-3">
              <Workflow className="w-3.5 h-3.5" />
              CREATIVE PROCESS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              {t(UI_LABELS.howIWork.title)}
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-2.5">
              {t(UI_LABELS.howIWork.subtitle)}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_I_WORK.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={cardInitial}
                whileInView={{ opacity: 1, scale: 1, y: 0, skewX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: theme === "creator" ? 0.3 : 0.45,
                  delay: idx * 0.08,
                }}
                className="theme-card rounded-3xl p-7 relative overflow-hidden"
              >
                <div
                  className={`font-mono font-bold text-4xl mb-4 ${
                    step.accent === "green"
                      ? "text-[var(--accent-1)]"
                      : "text-[var(--accent-2)]"
                  }`}
                >
                  {step.number}
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2.5">
                  {t(step.title)}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {t(step.description)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND THE WORK SECTION */}
      <section
        id="beyond"
        className="band-secondary relative z-10 py-24 px-5 sm:px-8"
      >
        <div className="theme-divider absolute top-0 inset-x-0" />

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={cardInitial}
            whileInView={{ opacity: 1, scale: 1, y: 0, skewX: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-2-soft)] border border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-2)] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              COMMUNITY & LIFE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              {t(UI_LABELS.beyond.title)}
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-2.5">
              {t(UI_LABELS.beyond.subtitle)}
            </p>
          </motion.div>

          {/* 3-Column Full-Bleed Portrait Photo Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BEYOND_ITEMS.map((item) => (
              <BeyondPhotoCard key={item.id} item={item} />
            ))}
          </div>

          {/* Outside the Calendar Interest Pills */}
          <div className="mt-14 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t(UI_LABELS.beyond.outsideTitle)}
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {INTEREST_PILLS.map((pill, idx) => (
                <span
                  key={pill.en}
                  className={`spirit-hover px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all hover:-translate-y-0.5 ${
                    idx % 2 === 0
                      ? "bg-[var(--accent-1-soft)] text-[var(--accent-1)] border-[var(--border-strong)]"
                      : "bg-[var(--accent-2-soft)] text-[var(--accent-2)] border-[var(--border-subtle)]"
                  }`}
                >
                  ✦ {t(pill)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
