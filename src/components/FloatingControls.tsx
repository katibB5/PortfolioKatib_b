"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { ThemeId, useTheme } from "@/context/LanguageContext";
import { THEME_META } from "@/data/portfolio";
import ChibiSprite from "@/components/ChibiSprite";

const EXTERIOR_CHIBI_FRAMES = Array.from(
  { length: 12 },
  (_, i) =>
    `/images/chibi/exterior-in-exterior/frame-${String(i + 1).padStart(2, "0")}.png`
);

const CREATOR_CHIBI_FRAMES = Array.from(
  { length: 12 },
  (_, i) =>
    `/images/chibi/creator-in-exterior/frame-${String(i + 1).padStart(2, "0")}.png`
);

const REALME_CHIBI_FRAMES = Array.from(
  { length: 12 },
  (_, i) =>
    `/images/chibi/realme-in-exterior/frame-${String(i + 1).padStart(2, "0")}.png`
);

/**
 * Exact Chibi left-center-right ordering per active theme:
 * - Theme 1 (exterior): [3 left, 1 center, 2 right]
 * - Theme 2 (creator):  [1 left, 2 center, 3 right]
 * - Theme 3 (realme):   [2 left, 3 center, 1 right]
 */
const CHIBI_ORDER_BY_THEME: Record<ThemeId, ThemeId[]> = {
  exterior: ["realme", "exterior", "creator"],
  creator: ["exterior", "creator", "realme"],
  realme: ["creator", "realme", "exterior"],
};

const CHIBI_CONFIG: Record<
  ThemeId,
  {
    frames: string[];
    loopStartIndex: number;
    hoverGlow: string;
  }
> = {
  exterior: {
    frames: EXTERIOR_CHIBI_FRAMES,
    loopStartIndex: 4, // Play 1-4 once, loop 5-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(184,145,70,0.55)]",
  },
  creator: {
    frames: CREATOR_CHIBI_FRAMES,
    loopStartIndex: 0, // Loop 1-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(50,232,117,0.5)]",
  },
  realme: {
    frames: REALME_CHIBI_FRAMES,
    loopStartIndex: 5, // Play 1-5 once, loop 6-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(176,38,255,0.55)]",
  },
};

export default function FloatingControls() {
  const {
    theme,
    exteriorLang,
    hasEntered,
    switchTheme,
    setExteriorLang,
    isMuted,
    toggleMute,
    t,
  } = useTheme();

  const [hoveredChibi, setHoveredChibi] = useState<ThemeId | null>(null);

  if (!hasEntered) return null;

  const orderedChibis = CHIBI_ORDER_BY_THEME[theme];

  return (
    <>
      {/* CORNER AUDIO MUTE/UNMUTE PLACEHOLDER (Bottom-Left) */}
      <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40">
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

      {/* ROTATING 3-CHIBI DOCK (Bottom-Right) — Descriptions & EN/TH toggle inside hover cards */}
      <div className="fixed bottom-2 right-2 sm:bottom-4 sm:right-5 z-40 flex items-end gap-0.5 sm:gap-1.5">
        {orderedChibis.map((id, positionIdx) => {
          const isCenter = positionIdx === 1;
          const isActive = theme === id;
          const isHovered = hoveredChibi === id;
          const meta = THEME_META[id];
          const cfg = CHIBI_CONFIG[id];

          const handleChibiClick = () => {
            if (id === "exterior" && theme === "exterior") {
              setExteriorLang(exteriorLang === "en" ? "th" : "en");
            } else {
              switchTheme(id);
            }
          };

          return (
            <motion.div
              key={id}
              layout
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onMouseEnter={() => setHoveredChibi(id)}
              onMouseLeave={() =>
                setHoveredChibi((prev) => (prev === id ? null : prev))
              }
              className="relative flex flex-col items-center"
            >
              {/* Hover-Only Description Card anchored above this Chibi */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.94 }}
                    transition={{ duration: 0.16 }}
                    className={`absolute bottom-full pb-2 z-50 w-52 ${
                      id === "exterior"
                        ? "left-1/2 -translate-x-1/2"
                        : positionIdx === 2
                        ? "right-0"
                        : "left-1/2 -translate-x-1/2"
                    }`}
                  >
                    <div className="theme-glass rounded-2xl p-3 border border-[var(--border-strong)] shadow-2xl text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-xs text-[var(--text-primary)] truncate">
                          {meta.shortCode}. {t(meta.name)}
                        </span>
                        {id !== "exterior" && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--accent-1-soft)] text-[var(--accent-1)]">
                            {meta.langBadge}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-snug">
                        {t(meta.subtitle)}
                      </p>

                      {/* Theme 1 EN / TH Language Switcher right next to LANGUAGE text */}
                      {id === "exterior" && (
                        <div className="mt-2.5 pt-2 border-t border-[var(--border-subtle)] flex items-center justify-center gap-2">
                          <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                            LANGUAGE
                          </span>
                          <div
                            role="group"
                            aria-label="Theme 1 Language Toggle"
                            className="flex items-center rounded-full bg-[var(--bg-primary)]/80 border border-[var(--border-strong)] p-0.5 text-[10px] font-mono"
                          >
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExteriorLang("en");
                              }}
                              className={`px-2.5 py-0.5 rounded-full font-bold transition-all ${
                                theme === "exterior" && exteriorLang === "en"
                                  ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)] shadow-sm"
                                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              EN
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExteriorLang("th");
                              }}
                              className={`px-2.5 py-0.5 rounded-full font-bold transition-all ${
                                theme === "exterior" && exteriorLang === "th"
                                  ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)] shadow-sm"
                                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              TH
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Clickable Animated Chibi Character */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.09, y: -4 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleChibiClick}
                aria-label={`${meta.shortCode}. ${t(meta.name)}`}
                className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
              >
                <ChibiSprite
                  frames={cfg.frames}
                  alt={`${meta.name.en} Chibi`}
                  fps={4}
                  loopStartIndex={cfg.loopStartIndex}
                  className={`object-contain transition-all duration-300 ${
                    cfg.hoverGlow
                  } ${
                    isCenter
                      ? "w-20 h-20 sm:w-28 sm:h-28 opacity-100 drop-shadow-[0_12px_22px_rgba(0,0,0,0.32)]"
                      : "w-14 h-14 sm:w-20 sm:h-20 opacity-85 hover:opacity-100 drop-shadow-[0_8px_16px_rgba(0,0,0,0.24)]"
                  }`}
                />
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] -mt-1 shadow-[0_0_8px_var(--accent-1)]" />
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
