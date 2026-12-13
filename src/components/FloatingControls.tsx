"use client";

import React, { useEffect, useState } from "react";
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
    inviteAccent: string;
    inviteGlow: string;
  }
> = {
  exterior: {
    frames: EXTERIOR_CHIBI_FRAMES,
    loopStartIndex: 4, // Play 1-4 once, loop 5-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(184,145,70,0.55)]",
    inviteAccent: "border-[#b89146]/80 text-[#b89146]",
    inviteGlow: "shadow-[0_6px_18px_rgba(184,145,70,0.35)]",
  },
  creator: {
    frames: CREATOR_CHIBI_FRAMES,
    loopStartIndex: 0, // Loop 1-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(50,232,117,0.5)]",
    inviteAccent: "border-[#32e875]/80 text-[#32e875]",
    inviteGlow: "shadow-[0_6px_18px_rgba(50,232,117,0.35)]",
  },
  realme: {
    frames: REALME_CHIBI_FRAMES,
    loopStartIndex: 5, // Play 1-5 once, loop 6-12
    hoverGlow: "group-hover:drop-shadow-[0_14px_26px_rgba(176,38,255,0.55)]",
    inviteAccent: "border-[#c084fc]/80 text-[#c084fc]",
    inviteGlow: "shadow-[0_6px_18px_rgba(176,38,255,0.4)]",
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
  const [atEndOfTheme, setAtEndOfTheme] = useState(false);

  // Detect when the user reaches the final layout (#contact / Footer) in ANY theme
  useEffect(() => {
    setAtEndOfTheme(false);
    if (!hasEntered) return;

    const handleWalkChange = (e: Event) => {
      const custom = e as CustomEvent<string | { id?: string }>;
      const id =
        typeof custom.detail === "string" ? custom.detail : custom.detail?.id;
      if (id) {
        setAtEndOfTheme(id === "contact");
      }
    };

    window.addEventListener("exterior-chamber-change", handleWalkChange);
    window.addEventListener("creator-node-change", handleWalkChange);

    // For vertical scroll mode (Theme 3 on desktop & all themes on mobile)
    const isVerticalMode =
      theme === "realme" ||
      (typeof window !== "undefined" && window.innerWidth < 768);

    let observer: IntersectionObserver | null = null;
    const handleScroll = () => {
      if (!isVerticalMode) return;
      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 180;
      setAtEndOfTheme(nearBottom);
    };

    if (isVerticalMode) {
      const footerEl = document.getElementById("contact");
      if (footerEl) {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]) {
              setAtEndOfTheme(entries[0].isIntersecting);
            }
          },
          { threshold: 0.2 }
        );
        observer.observe(footerEl);
      }
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    }

    return () => {
      window.removeEventListener("exterior-chamber-change", handleWalkChange);
      window.removeEventListener("creator-node-change", handleWalkChange);
      window.removeEventListener("scroll", handleScroll);
      if (observer) observer.disconnect();
    };
  }, [theme, hasEntered]);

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
              {/* End-of-Theme "Come in" Speech Bubble centered directly above each non-owner Chibi */}
              <div className="absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 z-40">
                <AnimatePresence>
                  {atEndOfTheme && !isActive && !isHovered && (
                    <motion.button
                      type="button"
                      onClick={() => switchTheme(id)}
                      initial={{ opacity: 0, y: 10, scale: 0.85 }}
                      animate={{
                        opacity: 1,
                        y: [0, -4, 0],
                        scale: 1,
                      }}
                      exit={{ opacity: 0, y: 6, scale: 0.88 }}
                      transition={{
                        opacity: { duration: 0.25 },
                        scale: { duration: 0.25 },
                        y: {
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: positionIdx * 0.35,
                        },
                      }}
                      className={`relative whitespace-nowrap cursor-pointer px-3 py-1 rounded-2xl theme-glass border ${cfg.inviteAccent} ${cfg.inviteGlow} font-mono text-[10px] sm:text-[11px] font-bold tracking-wide flex items-center gap-1 hover:scale-105 transition-transform`}
                    >
                      <span>Come in</span>
                      <span>→</span>
                      {/* Speech bubble tail */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-full left-1/2 -translate-x-1/2 -mt-[4px] w-2 h-2 rotate-45 bg-[var(--bg-elevated)] border-r border-b ${cfg.inviteAccent}`}
                      />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Minimal Hover-Only Pill centered directly above this Chibi: ONLY I / II / III + Language */}
              <div className="absolute bottom-full pb-2 left-1/2 -translate-x-1/2 z-50">
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.94 }}
                      transition={{ duration: 0.15 }}
                      className="whitespace-nowrap"
                    >
                    <div className="theme-glass rounded-full px-3 py-1.5 border border-[var(--border-strong)] shadow-xl flex items-center gap-2">
                      <span className="font-display font-bold text-xs text-[var(--text-primary)]">
                        {meta.shortCode}
                      </span>

                      {id === "exterior" ? (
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
                            className={`px-2 py-0.5 rounded-full font-bold transition-all ${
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
                            className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                              theme === "exterior" && exteriorLang === "th"
                                ? "bg-[var(--accent-1)] text-[var(--accent-1-fg)] shadow-sm"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            TH
                          </button>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--accent-1-soft)] text-[var(--accent-1)]">
                          {meta.langBadge}
                        </span>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>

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
