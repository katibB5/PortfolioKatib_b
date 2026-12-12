"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeId, useTheme } from "@/context/LanguageContext";

/**
 * One-Time Full-Screen Layered Entry Cover (100vw x 100vh) shown ONLY once on initial load.
 * Uses 3 pixel-aligned 16:9 layers (Background + Adam PNG + God PNG):
 * - Hover/Click Adam (left)  -> ONLY Adam's figure scales up smoothly -> enters Theme 3 (The Real Me)
 * - Hover/Click God (right)  -> ONLY God & Angels scale up smoothly  -> enters Theme 2 (The Creator)
 * - Click small glowing circle between the two fingertips OR mouse scroll -> enters Theme 1 (The Exterior)
 * - Minimal bold classical title: "PORTFOLIO KATIB"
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

    // Let the selected figure expand dramatically before the theme transition plays
    setTimeout(() => {
      switchTheme(target);
      setTimeout(() => {
        markEntered();
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }, 420);
    }, 280);
  };

  // Lock page scroll while the one-time cover is active;
  // scrolling down enters Theme 1 immediately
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

  const adamScale =
    clickedSide === "adam" ? 1.16 : hoveredSide === "adam" ? 1.07 : 1;
  const godScale =
    clickedSide === "god" ? 1.15 : hoveredSide === "god" ? 1.065 : 1;

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.section
          id="cover"
          key="creation-cover-layered"
          aria-label="Portfolio Katib"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] w-screen h-screen overflow-hidden bg-[#d8cfc0] select-none"
        >
          {/* Mathematically locked 16:9 full-bleed stage so BG + Adam + God + Fingertip Spark stay 100% aligned on every viewport */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: "max(100vw, calc(100vh * 16 / 9))",
              height: "max(100vh, calc(100vw * 9 / 16))",
            }}
          >
            {/* LAYER 1: Clean Fresco Background */}
            <img
              src="/images/creation-bg.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              draggable={false}
            />

            {/* LAYER 2: Independent ADAM Cutout (expands smoothly on hover/click) */}
            <motion.img
              src="/images/creation-adam.png"
              alt="Adam"
              animate={{
                scale: adamScale,
                filter:
                  hoveredSide === "adam" || clickedSide === "adam"
                    ? "drop-shadow(0 18px 34px rgba(84, 34, 48, 0.42))"
                    : "drop-shadow(0 6px 14px rgba(42, 30, 18, 0.16))",
              }}
              transition={{
                duration: clickedSide === "adam" ? 0.38 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "20% 62%" }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none will-change-transform"
              draggable={false}
            />

            {/* LAYER 3: Independent GOD & ANGELS Cutout (expands smoothly on hover/click) */}
            <motion.img
              src="/images/creation-god.png"
              alt="God"
              animate={{
                scale: godScale,
                filter:
                  hoveredSide === "god" || clickedSide === "god"
                    ? "drop-shadow(0 20px 36px rgba(24, 66, 38, 0.42))"
                    : "drop-shadow(0 6px 14px rgba(42, 30, 18, 0.16))",
              }}
              transition={{
                duration: clickedSide === "god" ? 0.38 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "74% 46%" }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none will-change-transform"
              draggable={false}
            />

            {/* CLICKABLE ZONE 1: ADAM (Left) -> Theme 3 (The Real Me) */}
            <button
              type="button"
              aria-label="Adam — Enter Theme 3: The Real Me"
              onMouseEnter={() => setHoveredSide("adam")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={() => enterWithPersona("adam", "realme")}
              className="absolute top-[22%] bottom-0 left-0 w-[37%] z-10 cursor-pointer focus:outline-none"
            />

            {/* CLICKABLE ZONE 2: GOD (Right) -> Theme 2 (The Creator) */}
            <button
              type="button"
              aria-label="God — Enter Theme 2: The Creator"
              onMouseEnter={() => setHoveredSide("god")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={() => enterWithPersona("god", "creator")}
              className="absolute top-[8%] bottom-[10%] left-[40%] right-0 z-10 cursor-pointer focus:outline-none"
            />

            {/* SMALL GLOWING CIRCLE RIGHT BETWEEN THE TWO FINGERTIPS -> Theme 1 (The Exterior) */}
            <button
              type="button"
              aria-label="Enter Theme 1: The Exterior"
              onMouseEnter={() => setHoveredSide("spark")}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={enterExterior}
              style={{ left: "38.45%", top: "45.55%" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none p-3"
            >
              <motion.span
                animate={{
                  scale:
                    hoveredSide === "spark" || clickedSide === "spark"
                      ? 1.55
                      : [1, 1.18, 1],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: hoveredSide === "spark" ? 0.25 : 2.2,
                  repeat: hoveredSide === "spark" ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="block w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#fffaf0] border-2 border-[#a67c37] shadow-[0_0_20px_rgba(255,248,225,0.95),0_0_38px_rgba(184,134,54,0.85)]"
              />
            </button>
          </div>

          {/* Big, Bold, Fresco-Harmonized Classical Title: "PORTFOLIO KATIB" */}
          <div className="pointer-events-none fixed top-7 sm:top-10 inset-x-0 z-30 flex justify-center px-4">
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[0.16em] uppercase text-center"
              style={{
                background:
                  "linear-gradient(180deg, #4b311c 0%, #7d5228 48%, #362011 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter:
                  "drop-shadow(0 2px 0 rgba(255, 248, 232, 0.85)) drop-shadow(0 6px 18px rgba(58, 36, 18, 0.28))",
              }}
            >
              Portfolio Katib
            </h1>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
