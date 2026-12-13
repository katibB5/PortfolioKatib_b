"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Sparkles, X, Home } from "lucide-react";
import { ThemeId, useTheme } from "@/context/LanguageContext";
import { THEME_META } from "@/data/portfolio";
import ChibiSprite from "@/components/ChibiSprite";

const THEMES: ThemeId[] = ["exterior", "creator", "realme"];

const CREATOR_IN_EXTERIOR_FRAMES = Array.from(
  { length: 12 },
  (_, i) =>
    `/images/chibi/creator-in-exterior/frame-${String(i + 1).padStart(2, "0")}.png`
);

const REALME_IN_EXTERIOR_FRAMES = Array.from(
  { length: 12 },
  (_, i) =>
    `/images/chibi/realme-in-exterior/frame-${String(i + 1).padStart(2, "0")}.png`
);

export default function FloatingControls() {
  const {
    theme,
    lang,
    exteriorLang,
    hasEntered,
    openCover,
    switchTheme,
    setExteriorLang,
    isMuted,
    toggleMute,
    t,
  } = useTheme();
  const [chibiOpen, setChibiOpen] = useState(false);

  if (!hasEntered) return null;

  const activeLangCode = lang === "en" ? "EN" : lang === "th" ? "TH" : "IS";

  return (
    <>
      {/* BOTTOM-LEFT: THEME 3 CHIBI (on Theme 1) + AUDIO MUTE/UNMUTE PLACEHOLDER */}
      <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 flex flex-col items-start gap-2">
        {/* ANIMATED THEME 3 CHIBI ON THEME 1: Plays frames 1-4 once, loops 5-12 — clicking enters Theme 3! */}
        {theme === "exterior" && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={() => switchTheme("realme")}
            aria-label="Enter Theme 3: The Real Me"
            title="Click to enter Theme III: The Real Me"
            className="group relative flex flex-col items-center focus:outline-none cursor-pointer -mb-1"
          >
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-1 px-2.5 py-1 rounded-full theme-glass border border-[var(--border-strong)] font-mono text-[10px] font-semibold text-[#9333ea] whitespace-nowrap shadow-md">
              III. The Real Me →
            </span>
            <ChibiSprite
              frames={REALME_IN_EXTERIOR_FRAMES}
              alt="The Real Me Chibi (Theme 1 Outfit)"
              fps={4}
              loopStartIndex={5}
              className="w-20 h-20 sm:w-32 sm:h-32 object-contain drop-shadow-[0_10px_22px_rgba(68,42,88,0.32)] group-hover:drop-shadow-[0_14px_28px_rgba(176,38,255,0.48)] transition-all"
            />
          </motion.button>
        )}

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute ambient audio" : "Mute ambient audio"}
          title={
            isMuted
              ? "Audio: Muted (Placeholder)"
              : "Audio: Playing Ambient (Placeholder)"
          }
          className="theme-glass spirit-hover h-11 w-11 sm:w-auto sm:px-3.5 rounded-full flex items-center justify-center gap-2 text-xs font-mono text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />
          ) : (
            <Volume2 className="w-4 h-4 text-[var(--accent-1)]" />
          )}
          <span className="hidden sm:inline text-[11px]">
            {isMuted ? "AUDIO OFF" : "AMBIENT ON"}
          </span>
          {!isMuted && (
            <span className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 h-2 bg-[var(--accent-1)] animate-pulse" />
              <span className="w-0.5 h-3 bg-[var(--accent-2)] animate-bounce" />
              <span className="w-0.5 h-1.5 bg-[var(--accent-1)] animate-pulse" />
            </span>
          )}
        </button>
      </div>

      {/* FLOATING CHIBI THEME & LANGUAGE SWITCHER (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {chibiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="theme-glass rounded-3xl p-3 w-72 max-w-[calc(100vw-2rem)] border border-[var(--border-strong)] shadow-2xl"
            >
              <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-1)] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  THEME & LANGUAGE
                </span>
                <button
                  type="button"
                  onClick={() => setChibiOpen(false)}
                  aria-label="Close Chibi Switcher"
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {/* HOME (Reopen Full-Screen Creation Cover) */}
                <button
                  type="button"
                  onClick={() => {
                    setChibiOpen(false);
                    openCover();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-2xl transition-all flex items-center justify-between gap-2 border border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Home className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">Home</div>
                      <div className="text-[10px] text-[var(--text-muted)] truncate">
                        Portfolio Katib · Cover
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--accent-1-soft)] text-[var(--accent-1)]">
                    COVER
                  </span>
                </button>

                {THEMES.map((id) => {
                  const meta = THEME_META[id];
                  const active = theme === id;

                  // Theme 1 (The Exterior) has 2 selectable languages: EN & TH
                  if (id === "exterior") {
                    return (
                      <div
                        key={id}
                        className={`px-3 py-2.5 rounded-2xl transition-all border ${
                          active
                            ? "bg-[var(--accent-1-soft)] border-[var(--border-strong)] text-[var(--text-primary)]"
                            : "border-transparent hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              switchTheme("exterior");
                              setChibiOpen(false);
                            }}
                            className="text-left min-w-0 flex-1"
                          >
                            <div className="text-xs font-bold truncate">
                              {meta.shortCode}. {t(meta.name)}
                            </div>
                            <div className="text-[10px] text-[var(--text-muted)] truncate">
                              {t(meta.subtitle)}
                            </div>
                          </button>

                          {/* EN / TH toggle strictly for Theme 1 */}
                          <div
                            role="group"
                            aria-label="Theme 1 language"
                            className="shrink-0 flex items-center rounded-full bg-[var(--bg-primary)]/70 border border-[var(--border-subtle)] p-0.5 text-[10px] font-mono"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setExteriorLang("en");
                                setChibiOpen(false);
                              }}
                              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                                active && exteriorLang === "en"
                                  ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)]"
                                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              EN
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setExteriorLang("th");
                                setChibiOpen(false);
                              }}
                              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                                active && exteriorLang === "th"
                                  ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)]"
                                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              TH
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Theme 2 (TH only) & Theme 3 (IS only)
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        switchTheme(id);
                        setChibiOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-2xl transition-all flex items-center justify-between gap-2 border ${
                        active
                          ? "bg-[var(--accent-1-soft)] border-[var(--border-strong)] text-[var(--text-primary)]"
                          : "border-transparent hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {meta.shortCode}. {t(meta.name)}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] truncate">
                          {t(meta.subtitle)}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                          active
                            ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)]"
                            : "bg-[var(--surface-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        {meta.langBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ANIMATED CHIBI CHARACTER ON THEME 1: Theme 2's Chibi in Theme 1 outfit — clicking enters Theme 2 immediately! */}
        {theme === "exterior" && !chibiOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={() => switchTheme("creator")}
            aria-label="Enter Theme 2: The Creator"
            title="Click to enter Theme II: The Creator"
            className="group relative flex flex-col items-center focus:outline-none cursor-pointer -mb-1"
          >
            {/* Hover speech pill */}
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-1 px-2.5 py-1 rounded-full theme-glass border border-[var(--border-strong)] font-mono text-[10px] font-semibold text-[var(--accent-1)] whitespace-nowrap shadow-md">
              II. The Creator →
            </span>
            <ChibiSprite
              frames={CREATOR_IN_EXTERIOR_FRAMES}
              alt="The Creator Chibi (Theme 1 Outfit)"
              fps={4}
              className="w-20 h-20 sm:w-32 sm:h-32 object-contain drop-shadow-[0_10px_22px_rgba(92,70,42,0.3)] group-hover:drop-shadow-[0_14px_28px_rgba(50,232,117,0.45)] transition-all"
            />
          </motion.button>
        )}

        {/* Chibi Theme & Language Menu Trigger Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setChibiOpen((prev) => !prev)}
          aria-label="Open Chibi Theme and Language Switcher"
          className="theme-glass spirit-hover group flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full border border-[var(--border-strong)] shadow-xl"
        >
          {/* Chibi Wireframe Avatar Blocking SVG */}
          <div className="relative w-10 h-10 rounded-full bg-[var(--accent-1-soft)] border border-dashed border-[var(--accent-1)] flex items-center justify-center">
            <svg
              viewBox="0 0 40 40"
              className="w-8 h-8 text-[var(--accent-1)]"
              fill="none"
            >
              <circle
                cx="20"
                cy="16"
                r="9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeDasharray={theme === "creator" ? "3 2" : undefined}
              />
              {theme === "exterior" && (
                <>
                  <path
                    d="M14 6 Q20 2 26 6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="17" cy="16" r="1.2" fill="currentColor" />
                  <circle cx="23" cy="16" r="1.2" fill="currentColor" />
                </>
              )}
              {theme === "creator" && (
                <>
                  <circle
                    cx="20"
                    cy="5"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M15.5 16 H18.5 M21.5 16 H24.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </>
              )}
              {theme === "realme" && (
                <>
                  <path
                    d="M15 14 L18 17 M18 14 L15 17 M22 14 L25 17 M25 14 L22 17"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </>
              )}
              <path
                d="M12 34 C12 27, 28 27, 28 34"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeDasharray="2 2"
              />
            </svg>
          </div>

          <div className="text-left leading-tight">
            <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
              CHIBI · THEME & LANG
            </div>
            <div className="font-display font-bold text-xs text-[var(--text-primary)]">
              {THEME_META[theme].shortCode}. {activeLangCode}
            </div>
          </div>
        </motion.button>
      </div>
    </>
  );
}
