"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Brain, Heart, Sparkles } from "lucide-react";
import { ThemeId, useTheme } from "@/context/LanguageContext";
import { SITE_PROFILE } from "@/data/portfolio";

/**
 * One-Time Full-Screen Entry Cover (100vh) shown ONLY once on initial website load.
 * Once the user scrolls down or clicks God / Adam, this cover dismisses permanently
 * and never reappears in any theme.
 */
export default function CreationCover() {
  const { hasEntered, markEntered, switchTheme } = useTheme();
  const touchStartY = useRef<number | null>(null);
  const enteredRef = useRef(false);

  const enterExteriorByScroll = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    markEntered();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const enterWithPersona = (target: ThemeId) => {
    if (enteredRef.current) return;
    enteredRef.current = true;

    if (target === "exterior") {
      markEntered();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    // Play Theme 1 -> 2 or 1 -> 3 transition overlay (z-[100]) above the cover,
    // and dismiss the cover mid-transition so the target theme Hero reveals seamlessly
    switchTheme(target);
    setTimeout(() => {
      markEntered();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 400);
  };

  // Lock page scroll while the one-time cover is active;
  // scrolling down (wheel, swipe up, ArrowDown/Space/PageDown) dismisses cover into Theme 1
  useEffect(() => {
    if (hasEntered) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 18) {
        enterExteriorByScroll();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "Enter"
      ) {
        e.preventDefault();
        enterExteriorByScroll();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      if (touchStartY.current - currentY > 32) {
        enterExteriorByScroll();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [hasEntered]);

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.section
          id="cover"
          key="creation-cover-once"
          aria-label="The Creation of Katib Entry Cover"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hero-shell fixed inset-0 z-[60] min-h-screen w-full flex flex-col items-center justify-between px-5 sm:px-10 py-8 sm:py-10 overflow-hidden"
        >
          {/* Top Minimal Plaque */}
          <div className="w-full max-w-6xl flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] animate-pulse" />
              <span>THE CREATION OF KATIB</span>
            </span>
            <span className="text-[var(--accent-2)]">CHOOSE YOUR ENTRY</span>
          </div>

          {/* Centerpiece: Full-Scale Interactive "The Creation of Katib" Blocking Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full max-w-5xl my-auto py-4"
          >
            <div className="theme-glass rounded-[2.25rem] p-4 sm:p-7 border border-[var(--border-strong)] relative overflow-hidden">
              <div className="text-center mb-5 sm:mb-7">
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[var(--accent-1)]">
                  INTERACTIVE ENTRY · BLOCKING PLACEHOLDER
                </div>
                <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-theme-gradient mt-1.5 tracking-tight">
                  The Creation of Katib
                </h1>
              </div>

              {/* Interactive Split Canvas: GOD (Left) <-> Spark / Medallion <-> ADAM (Right) */}
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 min-h-[320px] sm:min-h-[380px]">
                {/* LEFT: GOD SIDE -> Theme 2 (The Creator) */}
                <button
                  type="button"
                  onClick={() => enterWithPersona("creator")}
                  className="group relative rounded-3xl p-6 sm:p-8 text-left flex flex-col justify-between overflow-hidden border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] hover:border-[#32e875] hover:bg-[#0b1f12]/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#32e875]/15 text-[#15803d] border border-[#32e875]/50">
                      <Brain className="w-3.5 h-3.5" />
                      GOD SIDE
                    </span>
                  </div>

                  {/* Blocking Silhouette: Reaching Right */}
                  <div className="my-5 flex items-center justify-center">
                    <svg
                      viewBox="0 0 220 110"
                      className="w-48 sm:w-60 h-24 sm:h-28 text-[#16a34a] opacity-85 group-hover:translate-x-2 transition-transform duration-300"
                      fill="none"
                    >
                      <circle
                        cx="54"
                        cy="48"
                        r="26"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeDasharray="5 4"
                        opacity="0.6"
                      />
                      <circle
                        cx="54"
                        cy="48"
                        r="16"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M72 52 C110 50, 146 46, 206 54"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <circle cx="210" cy="54" r="4" fill="currentColor" />
                    </svg>
                  </div>

                  <div>
                    <div className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                      II. The Creator
                    </div>
                    <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                      Mind & Logic · Surreal Eclipse Garden (TH)
                    </div>
                  </div>
                </button>

                {/* RIGHT: ADAM SIDE -> Theme 3 (The Real Me) */}
                <button
                  type="button"
                  onClick={() => enterWithPersona("realme")}
                  className="group relative rounded-3xl p-6 sm:p-8 text-right flex flex-col justify-between overflow-hidden border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] hover:border-[#ff2e93] hover:bg-[#160b24]/15 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 flex-row-reverse">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#ff2e93]/15 text-[#db2777] border border-[#ff2e93]/45">
                      <Heart className="w-3.5 h-3.5" />
                      ADAM SIDE
                    </span>
                  </div>

                  {/* Blocking Silhouette: Reaching Left */}
                  <div className="my-5 flex items-center justify-center">
                    <svg
                      viewBox="0 0 220 110"
                      className="w-48 sm:w-60 h-24 sm:h-28 text-[#db2777] opacity-90 group-hover:-translate-x-2 transition-transform duration-300"
                      fill="none"
                    >
                      <rect
                        x="140"
                        y="24"
                        width="52"
                        height="52"
                        rx="14"
                        stroke="#0284c7"
                        strokeWidth="1.4"
                        strokeDasharray="4 4"
                        opacity="0.65"
                      />
                      <circle
                        cx="166"
                        cy="50"
                        r="16"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M148 54 C110 56, 74 58, 14 52"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <circle cx="10" cy="52" r="4" fill="currentColor" />
                    </svg>
                  </div>

                  <div>
                    <div className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                      III. The Real Me
                    </div>
                    <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                      Heart & Raw Impulse · Cyberpunk Collage (TH♥)
                    </div>
                  </div>
                </button>

                {/* CENTER SPARK MEDALLION (Enters Theme 1: The Exterior) */}
                <button
                  type="button"
                  onClick={() => enterWithPersona("exterior")}
                  title="Enter Theme 1: The Exterior (English)"
                  className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center group"
                >
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full p-1 bg-gradient-to-tr from-[#b89146] via-[#f5e7c6] to-[#8b7b9e] shadow-[0_0_36px_rgba(184,145,70,0.55)] group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={SITE_PROFILE.heroAvatar}
                      alt={SITE_PROFILE.nickname}
                      className="w-full h-full rounded-full object-cover object-top border-2 border-[var(--bg-primary)]"
                    />
                  </div>
                </button>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-1)]" />
                <span>
                  Click God or Adam to shift persona — or scroll down for Theme I (The Exterior)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Subtle Scroll-Down Indicator */}
          <button
            type="button"
            onClick={enterExteriorByScroll}
            className="group flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase">
              SCROLL TO ENTER · I. THE EXTERIOR
            </span>
            <div className="w-5 h-9 rounded-full border border-[var(--border-strong)] flex justify-center pt-1.5">
              <motion.div
                animate={{ y: [0, 9, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-2 rounded-full bg-[var(--accent-1)]"
              />
            </div>
            <ArrowDown className="w-3.5 h-3.5 opacity-60 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
