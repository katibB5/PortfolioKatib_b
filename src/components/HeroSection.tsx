"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Gamepad2 } from "lucide-react";
import { useTheme } from "@/context/LanguageContext";
import { SITE_PROFILE, THEME_META, UI_LABELS } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenCommand?: () => void;
}

export default function HeroSection({}: HeroSectionProps) {
  const { theme, lang, t } = useTheme();
  const activeLangCode = lang === "en" ? "EN" : lang === "th" ? "TH" : "IS";
  const bioText = t(SITE_PROFILE.heroBio);

  return (
    <section
      id="hero"
      className="band-secondary relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-20 px-5 sm:px-8 overflow-hidden"
    >
      {/* Theme 3 (The Real Me) Custom Full-Bleed Hero Background Artwork */}
      {theme === "realme" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="/images/hero-bg-realme.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-90"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-[#030207]" />
        </div>
      )}

      <div className="theme-divider absolute top-0 inset-x-0 z-10" />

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
                      : "radial-gradient(circle, rgba(176,38,255,0.52), rgba(192,132,252,0.28), transparent 72%)",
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
                  src={SITE_PROFILE.heroAvatars[theme]}
                  alt={`${SITE_PROFILE.nickname} — ${SITE_PROFILE.fullName}`}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    theme === "creator" ? "object-center" : "object-top"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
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
                  {THEME_META[theme].shortCode}. {activeLangCode}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Left Column: 3 Role Pills + Exact Greeting (No CTA buttons) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* 3 Role Pill Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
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

            {/* Exact Multi-Line Greeting Headline (First & Last Name stay on one line on every screen width) */}
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tight leading-[1.2] text-theme-gradient pb-2 space-y-1.5 max-w-full">
              {t(SITE_PROFILE.heroGreeting)
                .split("\n")
                .map((line, i, arr) => (
                  <span
                    key={i}
                    className={`block ${
                      i === arr.length - 1 && arr.length >= 3
                        ? "whitespace-nowrap text-[clamp(1.25rem,5.8vw,3.1rem)]"
                        : ""
                    }`}
                  >
                    {line}
                  </span>
                ))}
            </h1>

            {/* Optional Bio (only renders if non-empty) */}
            {bioText && (
              <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl leading-relaxed mt-4">
                {bioText}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
