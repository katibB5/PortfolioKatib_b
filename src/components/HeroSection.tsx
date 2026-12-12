"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Search, Gamepad2 } from "lucide-react";
import { useTheme } from "@/context/LanguageContext";
import { SITE_PROFILE, THEME_META, UI_LABELS } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenCommand: () => void;
}

export default function HeroSection({ onOpenCommand }: HeroSectionProps) {
  const { theme, t } = useTheme();

  return (
    <section
      id="hero"
      className="band-secondary relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-20 px-5 sm:px-8 overflow-hidden"
    >
      <div className="theme-divider absolute top-0 inset-x-0" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Right / Mobile-First: Stylized Katib Avatar Frame adapting to all 3 themes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 lg:order-2 flex justify-center relative"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px]">
              {/* Theme-tinted back aura */}
              <div
                className="animate-pulse-glow absolute -inset-4 rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    theme === "exterior"
                      ? "radial-gradient(circle, rgba(184,145,70,0.45), rgba(139,123,158,0.28), transparent 72%)"
                      : theme === "creator"
                      ? "radial-gradient(circle, rgba(50,232,117,0.45), rgba(201,242,107,0.22), transparent 72%)"
                      : "radial-gradient(circle, rgba(255,46,147,0.48), rgba(56,189,248,0.3), transparent 72%)",
                }}
              />

              {/* Outer ring */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-[var(--border-strong)] animate-[spin_28s_linear_infinite]" />

              {/* Avatar Frame */}
              <div
                className={`relative w-full h-full overflow-hidden border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl group ${
                  theme === "exterior"
                    ? "rounded-t-full rounded-b-[2rem]"
                    : theme === "creator"
                    ? "rounded-[2.5rem_1rem_2.5rem_1.2rem]"
                    : "rounded-[2.25rem]"
                }`}
              >
                <img
                  src={SITE_PROFILE.heroAvatar}
                  alt={`${SITE_PROFILE.nickname} — ${SITE_PROFILE.fullName}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Floating Micro-Badge 1 */}
              <div className="absolute -left-4 sm:-left-6 bottom-8 theme-glass px-3.5 py-2 rounded-2xl border border-[var(--border-strong)] flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-[var(--accent-1)]" />
                <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)] tracking-wider">
                  {t(UI_LABELS.hero.yearBadge)}
                </span>
              </div>

              {/* Floating Micro-Badge 2 */}
              <div className="absolute -right-3 sm:-right-5 top-8 theme-glass px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-2)] tracking-wider">
                  {THEME_META[theme].shortCode}. {THEME_META[theme].langBadge}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Left Column: Existing Hero Greeting, Role Tags, Tilted Name Sticker, Bio, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* 3 Role Pill Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-5">
              {SITE_PROFILE.heroRoles.map((role, idx) => (
                <span
                  key={role.en}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-transform hover:-translate-y-0.5 ${
                    idx === 0
                      ? "bg-[var(--accent-1-soft)] text-[var(--accent-1)] border-[var(--border-strong)]"
                      : idx === 1
                      ? "bg-[var(--accent-2-soft)] text-[var(--accent-2)] border-[var(--border-subtle)]"
                      : "bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  ✦ {t(role)}
                </span>
              ))}
            </div>

            {/* Oversized Gradient Display Headline */}
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-theme-gradient pb-2">
              {t(SITE_PROFILE.heroGreeting)}
            </h2>

            {/* Signature Tilted Floating Name-Tag Pill */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="mt-3 mb-6 -rotate-2 inline-flex items-center gap-2.5 px-5 py-2 rounded-full theme-glass border border-[var(--border-strong)]"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
              <span className="font-display font-semibold text-base sm:text-lg text-[var(--text-primary)] tracking-wide">
                {SITE_PROFILE.fullName}
              </span>
            </motion.div>

            {/* Concise Bio */}
            <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl leading-relaxed mb-8">
              {t(SITE_PROFILE.heroBio)}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3">
              <a
                href="#projects"
                className="spirit-hover px-6 py-3 rounded-full bg-[var(--accent-1)] text-[var(--accent-1-fg)] font-display font-bold text-sm tracking-wide transition-all shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
              >
                {t(UI_LABELS.hero.exploreBtn)} →
              </a>
              <button
                type="button"
                onClick={onOpenCommand}
                className="spirit-hover px-5 py-3 rounded-full theme-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] font-medium text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <Search className="w-4 h-4 text-[var(--accent-1)]" />
                <span>{t(UI_LABELS.hero.quickSearch)}</span>
                <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] font-mono text-[10px] text-[var(--text-muted)]">
                  Ctrl K
                </kbd>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
