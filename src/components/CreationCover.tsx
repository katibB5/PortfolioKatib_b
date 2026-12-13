"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeId, useTheme } from "@/context/LanguageContext";

/**
 * Full-Screen Layered Home / Entry Cover (Desktop 100vw x 100vh + Mobile Portrait 100dvh).
 * - Desktop (md+): Full-bleed locked 16:9 painting with "Portfolio Katib" in the sky above Adam's head.
 * - Mobile (<md): Full-height fresco backdrop + centered "Portfolio Katib" title + uncropped 16:9 interactive
 *   Adam/God/Fingertip painting stage so both figures and the spark circle are 100% visible and tappable!
 */
export default function CreationCover() {
  const { theme, hasEntered, visitedThemes, markEntered, switchTheme } =
    useTheme();
  const touchStartY = useRef<number | null>(null);
  const enteredRef = useRef(false);

  const [hoveredSide, setHoveredSide] = useState<"adam" | "god" | "spark" | null>(
    null
  );
  const [clickedSide, setClickedSide] = useState<"adam" | "god" | "spark" | null>(
    null
  );

  // Reset interaction locks whenever the Home Cover is opened
  useEffect(() => {
    if (!hasEntered) {
      enteredRef.current = false;
      setHoveredSide(null);
      setClickedSide(null);
    }
  }, [hasEntered]);

  const adamAwakened = visitedThemes.includes("realme");
  const godAwakened = visitedThemes.includes("creator");

  const adamSrc = adamAwakened
    ? "/images/creation-adam-awakened.png"
    : "/images/creation-adam.png";
  const godSrc = godAwakened
    ? "/images/creation-god-awakened.png"
    : "/images/creation-god.png";

  // Cover title glossy metallic color evolves after visiting Theme 2 (left purple) & Theme 3 (right-bottom green)
  const titleColorClass =
    godAwakened && adamAwakened
      ? "cover-purple-green-title"
      : godAwakened
      ? "cover-purple-gold-title"
      : adamAwakened
      ? "cover-gold-green-title"
      : "cover-gold-title";

  const enterExterior = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setClickedSide("spark");

    if (theme !== "exterior") {
      switchTheme("exterior");
      setTimeout(() => {
        markEntered();
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }, 280);
    } else {
      setTimeout(() => {
        markEntered();
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }, 180);
    }
  };

  const enterWithPersona = (side: "adam" | "god", target: ThemeId) => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setClickedSide(side);

    setTimeout(() => {
      if (theme !== target) {
        switchTheme(target);
        setTimeout(() => {
          markEntered();
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        }, 420);
      } else {
        markEntered();
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }, 280);
  };

  // Lock page scroll while the Home Cover is active;
  // scrolling down or swiping up enters Theme 1 immediately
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
      if (touchStartY.current - currentY > 36) {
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
  }, [hasEntered, theme]);

  const adamScale =
    clickedSide === "adam" ? 1.16 : hoveredSide === "adam" ? 1.07 : 1;
  const godScale =
    clickedSide === "god" ? 1.15 : hoveredSide === "god" ? 1.065 : 1;

  // Reusable 3-layer interactive painting content (used in both desktop full-bleed & mobile uncropped stage)
  const renderInteractiveLayers = () => (
    <>
      <img
        src="/images/creation-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      <motion.img
        key={adamSrc}
        src={adamSrc}
        alt="Adam"
        animate={{
          scale: adamScale,
          filter:
            hoveredSide === "adam" || clickedSide === "adam"
              ? adamAwakened
                ? "drop-shadow(0 18px 36px rgba(176, 38, 255, 0.48))"
                : "drop-shadow(0 18px 34px rgba(84, 34, 48, 0.42))"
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

      <motion.img
        key={godSrc}
        src={godSrc}
        alt="God"
        animate={{
          scale: godScale,
          filter:
            hoveredSide === "god" || clickedSide === "god"
              ? godAwakened
                ? "drop-shadow(0 20px 38px rgba(50, 232, 117, 0.45))"
                : "drop-shadow(0 20px 36px rgba(24, 66, 38, 0.42))"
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
        className="absolute top-[20%] bottom-0 left-0 w-[37%] z-10 cursor-pointer focus:outline-none"
      />

      {/* CLICKABLE ZONE 2: GOD (Right) -> Theme 2 (The Creator) */}
      <button
        type="button"
        aria-label="God — Enter Theme 2: The Creator"
        onMouseEnter={() => setHoveredSide("god")}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => enterWithPersona("god", "creator")}
        className="absolute top-[6%] bottom-[8%] left-[40%] right-0 z-10 cursor-pointer focus:outline-none"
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
          className="block w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-[#fffaf0] border-2 border-[#a67c37] shadow-[0_0_20px_rgba(255,248,225,0.95),0_0_38px_rgba(184,134,54,0.85)]"
        />
      </button>
    </>
  );

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.section
          id="cover"
          key="creation-cover-layered"
          aria-label="Portfolio Katib"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] w-screen h-[100dvh] overflow-hidden bg-[#d8cfc0] select-none"
        >
          {/* ================= DESKTOP / LANDSCAPE (md+) ================= */}
          <div
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: "max(100vw, calc(100vh * 16 / 9))",
              height: "max(100vh, calc(100vw * 9 / 16))",
            }}
          >
            {renderInteractiveLayers()}

            {/* Glossy, Ornate, Larger Breathing Title above Adam's head */}
            <div
              style={{ left: "5%", top: "9%", width: "41%" }}
              className="pointer-events-none absolute z-30 flex justify-center"
            >
              <motion.h1
                animate={{
                  scale: [1, 1.045, 1],
                  y: [0, -4, 0],
                }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`${titleColorClass} font-black text-5xl lg:text-[4.8rem] leading-[1.05] tracking-[0.08em] text-center will-change-transform`}
              >
                <span className="block">Portfolio</span>
                <span className="block">Katib</span>
              </motion.h1>
            </div>
          </div>

          {/* ================= MOBILE PORTRAIT (< md) ================= */}
          <div className="md:hidden relative w-full h-full flex flex-col justify-between items-center py-10 px-3 overflow-hidden">
            {/* Soft blurred fresco atmosphere filling the vertical phone viewport */}
            <img
              src="/images/creation-bg.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-[6px] opacity-85 pointer-events-none"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#e8dfd0]/70 via-transparent to-[#2b1f14]/60" />

            {/* Mobile Top Title */}
            <motion.h1
              animate={{
                scale: [1, 1.04, 1],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`relative z-20 ${titleColorClass} font-black text-4xl xs:text-5xl leading-[1.08] tracking-[0.08em] text-center mt-4`}
            >
              <span className="block">Portfolio</span>
              <span className="block">Katib</span>
            </motion.h1>

            {/* Uncropped 16:9 Interactive Stage so Adam, God, and Fingertip Spark are 100% tappable on phones */}
            <div className="relative z-20 w-full aspect-video rounded-2xl overflow-hidden shadow-[0_18px_50px_rgba(38,24,12,0.45)] border border-[#a67c37]/50">
              {renderInteractiveLayers()}
            </div>

            {/* Subtle Mobile Swipe / Tap Hint */}
            <button
              type="button"
              onClick={enterExterior}
              className="relative z-20 mb-2 px-4 py-2 rounded-full bg-black/35 backdrop-blur-md border border-[#fff3c4]/30 font-mono text-[10px] tracking-[0.2em] uppercase text-[#fff7e6]"
            >
              Tap Adam / God / Spark · Swipe Up
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
