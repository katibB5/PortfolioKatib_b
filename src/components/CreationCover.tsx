"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeId, useTheme } from "@/context/LanguageContext";

/**
 * One-Time Full-Screen Entry Cover (100vw x 100vh) shown ONLY once on initial load.
 * Uses Michelangelo's Creation of Adam full-bleed:
 * - Left (Adam): hover/click expands Adam -> transitions into Theme 3 (The Real Me)
 * - Right (God): hover/click expands God -> transitions into Theme 2 (The Creator)
 * - Small circle between the two fingertips OR mouse scroll -> enters Theme 1 (The Exterior)
 * - Minimal text: ONLY "Portfolio Katib"
 */
export default function CreationCover() {
  const { hasEntered, markEntered, switchTheme } = useTheme();
  const touchStartY = useRef<number | null>(null);
  const enteredRef = useRef(false);

  const [hoveredSide, setHoveredSide] = useState<"adam" | "god" | "spark" | null>(
    null
  );
  const [clickedSide, setClickedSide] = useState<"adam" | "god" | "spark" | null>(
    null
  );

  const enterExterior = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setClickedSide("spark");
    setTimeout(() => {
      markEntered();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 180);
  };

  const enterWithPersona = (side: "adam" | "god", target: ThemeId) => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setClickedSide(side);

    // Let the figure expansion animation play briefly, then trigger theme transition
    setTimeout(() => {
      switchTheme(target);
      setTimeout(() => {
        markEntered();
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }, 420);
    }, 260);
  };

  // Lock page scroll while the one-time cover is active;
  // scrolling down (wheel / touch swipe / ArrowDown) enters Theme 1 immediately
  useEffect(() => {
    if (hasEntered) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 18) {
        enterExterior();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        enterExterior();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      if (touchStartY.current - currentY > 32) {
        enterExterior();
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

  // Compute smooth zoom/expansion target based on hovered or clicked figure
  const getStageMotion = () => {
    if (clickedSide === "adam") {
      return { scale: 1.24, x: "8%", y: "-3%" };
    }
    if (clickedSide === "god") {
      return { scale: 1.24, x: "-8%", y: "2%" };
    }
    if (clickedSide === "spark") {
      return { scale: 1.08, x: "0%", y: "0%" };
    }
    if (hoveredSide === "adam") {
      return { scale: 1.055, x: "2.2%", y: "-0.8%" };
    }
    if (hoveredSide === "god") {
      return { scale: 1.055, x: "-2.2%", y: "0.8%" };
    }
    return { scale: 1, x: "0%", y: "0%" };
  };

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.section
          id="cover"
          key="creation-cover-fullscreen"
          aria-label="Portfolio Katib"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] w-screen h-screen overflow-hidden bg-[#1b1611] select-none"
        >
          {/* Full-Screen Interactive Painting Stage */}
          <motion.div
            animate={getStageMotion()}
            transition={{
              duration: clickedSide ? 0.45 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full h-full"
          >
            {/* Full-Bleed Creation of Adam Image */}
            <img
              src="/images/creation-cover.jpg"
              alt="The Creation of Katib"
              className="w-full h-full object-cover object-[42%_45%]"
              draggable={false}
            />

            {/* Soft edge vignette for cinematic focus */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/45" />

            {/* Subtle Glow Highlight on Hover/Click: ADAM (Left) */}
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 w-[44%] transition-opacity duration-300 ${
                hoveredSide === "adam" || clickedSide === "adam"
                  ? "opacity-100"
                  : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 75% 65% at 38% 58%, rgba(255, 46, 147, 0.22), transparent 72%)",
              }}
            />

            {/* Subtle Glow Highlight on Hover/Click: GOD (Right) */}
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 w-[56%] transition-opacity duration-300 ${
                hoveredSide === "god" || clickedSide === "god"
                  ? "opacity-100"
                  : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 75% 65% at 62% 42%, rgba(50, 232, 117, 0.24), transparent 72%)",
              }}
            />

            {/* CLICKABLE ZONE 1: ADAM (Left side of painting) -> Theme 3 (The Real Me) */}
            <button
              type="button"
              aria-label="Adam — Enter Theme 3: The Real Me"
              onMouseEnter={() => setHoveredSide("adam")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={() => enterWithPersona("adam", "realme")}
              className="absolute inset-y-0 left-0 w-[35%] z-10 cursor-pointer focus:outline-none"
            />

            {/* CLICKABLE ZONE 2: GOD (Right side of painting) -> Theme 2 (The Creator) */}
            <button
              type="button"
              aria-label="God — Enter Theme 2: The Creator"
              onMouseEnter={() => setHoveredSide("god")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={() => enterWithPersona("god", "creator")}
              className="absolute inset-y-0 right-0 w-[60%] z-10 cursor-pointer focus:outline-none"
            />

            {/* SMALL GLOWING CIRCLE RIGHT BETWEEN THE TWO FINGERTIPS -> Theme 1 (The Exterior) */}
            <button
              type="button"
              aria-label="Enter Theme 1: The Exterior"
              onMouseEnter={() => setHoveredSide("spark")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={enterExterior}
              style={{ left: "36.7%", top: "43.9%" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none p-3"
            >
              <motion.span
                animate={{
                  scale:
                    hoveredSide === "spark" || clickedSide === "spark"
                      ? 1.55
                      : [1, 1.18, 1],
                  opacity: [0.82, 1, 0.82],
                }}
                transition={{
                  duration: hoveredSide === "spark" ? 0.25 : 2.2,
                  repeat: hoveredSide === "spark" ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="block w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#fff7e6] border-2 border-[#d4af37] shadow-[0_0_22px_rgba(255,244,214,0.95),0_0_44px_rgba(212,175,55,0.85)]"
              />
            </button>
          </motion.div>

          {/* Minimal Title ONLY: "Portfolio Katib" */}
          <div className="pointer-events-none fixed top-7 sm:top-9 inset-x-0 z-30 flex justify-center px-4">
            <h1 className="font-display font-semibold text-xl sm:text-3xl tracking-[0.22em] uppercase text-[#faf5ea] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              Portfolio Katib
            </h1>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
