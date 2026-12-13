"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

// Deterministic particles & raindrops (zero hydration mismatch)
const ANGEL_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  startX: 160 + (i % 5) * 95 - (i % 2) * 35,
  startY: -220 + (i * 37) % 440,
  size: 5 + (i % 4) * 3,
  delay: (i % 6) * 0.06,
}));

const BLACK_VOID_DROPS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 4.15) % 92)}%`,
  height: 55 + (i % 5) * 26,
  delay: 0.72 + (i % 8) * 0.075,
  duration: 0.42 + (i % 4) * 0.08,
}));

/**
 * Cinematic Framer Motion theme transition cutscenes:
 * - Theme 1 -> Theme 2 (2.8s):
 *   Golden light orbs dissolve into green neural filaments -> Brain SVG forms around Creator Chibi ->
 *   Electric Beta/Gamma wave surge & green shockwave reveals Theme 2.
 * - Theme 1 -> Theme 3 (2.8s):
 *   Black crow swoops into center -> blinding white void opens -> black rain falls & pools ->
 *   Crying Real Me Chibi silhouette in purple puddle -> camera spins & sinks into Theme 3.
 * - Other switches: Fast, clean persona-tinted veil.
 */
export default function ThemeTransitionOverlay() {
  const { transition } = useTheme();

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={`${transition.from}-${transition.to}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex items-center justify-center"
        >
          {/* ================================================================
              CUTSCENE 1 -> 2 : NEURAL BRAIN AWAKENING (2.8s)
             ================================================================ */}
          {transition.from === "exterior" && transition.to === "creator" && (
            <>
              {/* Base dark neural void backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.96, 0.98, 0.98, 0] }}
                transition={{
                  duration: 2.8,
                  times: [0, 0.14, 0.68, 0.78, 1],
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-[#030b06]"
              />

              {/* Beat 1: Golden angel orbs converging from right & turning emerald */}
              {ANGEL_PARTICLES.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{
                    x: p.startX,
                    y: p.startY,
                    scale: 1.4,
                    opacity: 0,
                    backgroundColor: "#f7df9c",
                  }}
                  animate={{
                    x: [p.startX, p.startX * 0.35, 0],
                    y: [p.startY, p.startY * 0.4, 0],
                    scale: [1.3, 0.9, 0.15],
                    opacity: [0, 0.95, 0.85, 0],
                    backgroundColor: ["#f7df9c", "#32e875", "#c9f26b"],
                  }}
                  transition={{
                    delay: p.delay,
                    duration: 1.15,
                    ease: "easeInOut",
                  }}
                  style={{ width: p.size, height: p.size }}
                  className="absolute rounded-full shadow-[0_0_16px_rgba(50,232,117,0.9)]"
                />
              ))}

              {/* Beat 2: Stylized Anatomical Brain & Converging Dendrites Panning to Center */}
              <motion.div
                initial={{ x: 110, scale: 0.78, opacity: 0 }}
                animate={{
                  x: [110, 0, 0, 0],
                  scale: [0.78, 1.0, 1.12, 1.85],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.35,
                  times: [0, 0.35, 0.74, 1],
                  ease: "easeInOut",
                }}
                className="relative flex items-center justify-center w-[360px] h-[360px] sm:w-[460px] sm:h-[460px]"
              >
                {/* Brain + Neural Web SVG */}
                <svg
                  viewBox="0 0 420 420"
                  fill="none"
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Outer brain silhouette lobes */}
                  <motion.path
                    d="M210 92 C162 88, 118 112, 102 152 C82 162, 76 196, 92 222 C84 252, 104 288, 138 296 C158 318, 192 320, 210 304 C228 320, 262 318, 282 296 C316 288, 336 252, 328 222 C344 196, 338 162, 318 152 C302 112, 258 88, 210 92 Z"
                    stroke="#32e875"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    initial={{ strokeDashoffset: 1, opacity: 0.3 }}
                    animate={{ strokeDashoffset: 0, opacity: [0.3, 1, 1] }}
                    transition={{ delay: 0.22, duration: 1.05, ease: "easeOut" }}
                  />
                  {/* Inner gyri / brain folds */}
                  <motion.path
                    d="M145 148 C165 136, 188 150, 198 170 M275 148 C255 136, 232 150, 222 170 M118 202 C142 192, 166 208, 178 226 M302 202 C278 192, 254 208, 242 226 M150 264 C172 252, 192 262, 206 278 M270 264 C248 252, 228 262, 214 278 M210 96 L210 302"
                    stroke="#c9f26b"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    initial={{ strokeDashoffset: 1, opacity: 0 }}
                    animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                    transition={{ delay: 0.55, duration: 0.9, ease: "easeOut" }}
                  />
                  {/* Radiating neural dendrite threads */}
                  <motion.path
                    d="M102 152 L28 96 M92 222 L20 232 M138 296 L64 360 M318 152 L392 96 M328 222 L402 232 M282 296 L356 360"
                    stroke="#32e875"
                    strokeWidth="1.6"
                    strokeOpacity="0.65"
                    pathLength={1}
                    strokeDasharray="1"
                    initial={{ strokeDashoffset: 1 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ delay: 0.1, duration: 0.75 }}
                  />
                </svg>

                {/* Creator Chibi emerging inside the brain core */}
                <motion.img
                  src="/images/chibi/creator-in-exterior/frame-01.png"
                  alt=""
                  initial={{ scale: 0.45, opacity: 0, filter: "brightness(0.4) drop-shadow(0 0 0px #32e875)" }}
                  animate={{
                    scale: [0.45, 0.96, 1.05],
                    opacity: [0, 0.95, 1],
                    filter: [
                      "brightness(0.4) drop-shadow(0 0 0px #32e875)",
                      "brightness(1.08) drop-shadow(0 0 26px rgba(50,232,117,0.85))",
                      "brightness(1.25) drop-shadow(0 0 38px rgba(201,242,107,0.95))",
                    ],
                  }}
                  transition={{ delay: 0.48, duration: 1.25, ease: "easeOut" }}
                  className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 object-contain select-none"
                />
              </motion.div>

              {/* Beat 3: Horizontal Electric Brainwave Surge (1,000ms BETA -> GAMMA) */}
              <motion.svg
                viewBox="0 0 1200 180"
                fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ delay: 1.25, duration: 0.9, times: [0, 0.2, 0.75, 1] }}
                className="absolute inset-x-0 w-full h-36 z-20"
              >
                <motion.path
                  d="M0 90 L220 90 L265 48 L305 135 L350 28 L395 152 L445 18 L495 162 L550 22 L600 158 L655 12 L710 168 L765 30 L815 148 L865 55 L910 115 L960 90 L1200 90"
                  stroke="#c9f26b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ delay: 1.25, duration: 0.65, ease: "easeInOut" }}
                  style={{
                    filter: "drop-shadow(0 0 12px rgba(50,232,117,0.95))",
                  }}
                />
              </motion.svg>

              {/* Climax: Green Neural Energy Shockwave revealing Theme 2 */}
              <motion.div
                initial={{ scale: 0.1, opacity: 0 }}
                animate={{ scale: [0.1, 6.2], opacity: [0, 0.96, 0] }}
                transition={{ delay: 1.65, duration: 0.95, ease: "easeOut" }}
                className="absolute w-72 h-72 rounded-full blur-2xl z-30"
                style={{
                  background:
                    "radial-gradient(circle, rgba(201,242,107,0.98) 0%, rgba(50,232,117,0.82) 36%, rgba(3,11,6,0) 74%)",
                }}
              />
            </>
          )}

          {/* ================================================================
              CUTSCENE 1 -> 3 : CROW -> WHITE VOID -> BLACK RAIN -> TEAR PUDDLE SINK (2.8s)
             ================================================================ */}
          {transition.from === "exterior" && transition.to === "realme" && (
            <>
              {/* Beat 1a: Slight dim + Stylized Black Crow swooping into the heart */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.45, 0] }}
                transition={{ duration: 0.72, times: [0, 0.6, 1] }}
                className="absolute inset-0 bg-black"
              />

              <motion.svg
                viewBox="0 0 220 140"
                fill="none"
                initial={{ x: "-42vw", y: "-26vh", scale: 0.55, rotate: -14, opacity: 0 }}
                animate={{
                  x: ["-42vw", "-6vw", "0vw"],
                  y: ["-26vh", "-4vh", "0vh"],
                  scale: [0.55, 1.35, 2.4],
                  rotate: [-14, 6, 12],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{ duration: 0.75, times: [0, 0.55, 0.82, 1], ease: "easeIn" }}
                className="absolute z-20 w-56 h-36"
              >
                {/* Crow silhouette body & sweeping wings */}
                <path
                  d="M108 72 C92 52, 56 20, 14 26 C38 46, 56 64, 72 80 C52 84, 34 94, 22 108 C50 100, 76 96, 98 94 C112 106, 134 110, 152 104 C166 98, 178 86, 198 84 C184 74, 172 68, 162 66 C174 48, 192 32, 210 22 C176 24, 142 44, 122 64 C118 66, 112 68, 108 72 Z"
                  fill="#08060d"
                  stroke="#c084fc"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                {/* Glowing eye */}
                <circle cx="164" cy="75" r="2.6" fill="#e879f9" />
              </motion.svg>

              {/* Beat 1b: Bright White Heart-Aperture expands into pure White Void */}
              <motion.div
                initial={{ scale: 0.04, opacity: 0 }}
                animate={{
                  scale: [0.04, 1.2, 12],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  delay: 0.52,
                  duration: 1.15,
                  times: [0, 0.25, 0.72, 1],
                  ease: "easeInOut",
                }}
                className="absolute z-20 w-44 h-44 rounded-full bg-white shadow-[0_0_80px_40px_rgba(255,255,255,0.95)]"
              />

              {/* Pure White Void Sheet transitioning into Deep Obsidian Darkness */}
              <motion.div
                initial={{ opacity: 0, backgroundColor: "#ffffff" }}
                animate={{
                  opacity: [0, 1, 1, 1, 0],
                  backgroundColor: [
                    "#ffffff",
                    "#ffffff",
                    "#090512",
                    "#030207",
                    "#030207",
                  ],
                }}
                transition={{
                  delay: 0.62,
                  duration: 2.15,
                  times: [0, 0.1, 0.42, 0.72, 1],
                  ease: "easeInOut",
                }}
                className="absolute inset-0 z-20"
              />

              {/* Beat 2: Heavy Black Ink Rain falling across the White Void */}
              <div className="absolute inset-0 z-30 overflow-hidden">
                {BLACK_VOID_DROPS.map((drop) => (
                  <motion.div
                    key={drop.id}
                    initial={{ y: "-20vh", opacity: 0 }}
                    animate={{ y: "115vh", opacity: [0, 0.95, 0.9, 0] }}
                    transition={{
                      delay: drop.delay,
                      duration: drop.duration,
                      repeat: 1,
                      ease: "linear",
                    }}
                    style={{
                      left: drop.left,
                      height: drop.height,
                      width: drop.id % 3 === 0 ? 3 : 2,
                    }}
                    className="absolute top-0 rounded-full bg-gradient-to-b from-transparent via-black to-[#1a0b2e]"
                  />
                ))}
              </div>

              {/* Beat 3: Crying Real Me Chibi Silhouette inside Purple Tear Puddle + Spinning Camera Sink */}
              <motion.div
                initial={{ scale: 0.72, rotate: 0, opacity: 0 }}
                animate={{
                  scale: [0.72, 1.0, 1.08, 3.6],
                  rotate: [0, 0, -4, 18],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  delay: 1.2,
                  duration: 1.48,
                  times: [0, 0.28, 0.56, 1],
                  ease: "easeInOut",
                }}
                className="relative z-40 flex flex-col items-center justify-center"
              >
                {/* Crying Real Me Chibi Silhouette */}
                <img
                  src="/images/chibi/realme-in-exterior/frame-01.png"
                  alt=""
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain select-none"
                  style={{
                    filter:
                      "brightness(0.24) contrast(1.45) drop-shadow(0 0 24px rgba(176,38,255,0.85))",
                  }}
                />

                {/* Expanding Tear Puddle Ripples underneath */}
                <div className="relative -mt-6 w-64 h-16 flex items-center justify-center">
                  {[0, 0.24, 0.48].map((delay, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0.3, opacity: 0.9 }}
                      animate={{ scale: 2.3, opacity: 0 }}
                      transition={{
                        delay: 1.25 + delay,
                        duration: 0.95,
                        ease: "easeOut",
                      }}
                      className="absolute w-44 h-12 rounded-full border-2 border-[#b026ff] shadow-[0_0_24px_rgba(192,132,252,0.7)]"
                    />
                  ))}
                  <div
                    className="w-52 h-10 rounded-full blur-md"
                    style={{
                      background:
                        "radial-gradient(ellipse, rgba(176,38,255,0.55) 0%, rgba(10,4,20,0.9) 65%, transparent 100%)",
                    }}
                  />
                </div>
              </motion.div>
            </>
          )}

          {/* FALLBACK SMOOTH TRANSITIONS (returning to Exterior or switching 2 <-> 3) */}
          {!(
            transition.from === "exterior" &&
            (transition.to === "creator" || transition.to === "realme")
          ) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.92, 0] }}
              transition={{ duration: 0.62, ease: "easeInOut" }}
              className="absolute inset-0"
              style={{
                background:
                  transition.to === "exterior"
                    ? "radial-gradient(circle, rgba(250,247,242,0.98) 0%, rgba(232,213,178,0.92) 100%)"
                    : transition.to === "creator"
                    ? "radial-gradient(circle, rgba(50,232,117,0.45) 0%, rgba(6,16,9,0.96) 75%)"
                    : "radial-gradient(circle, rgba(176,38,255,0.45) 0%, rgba(3,2,7,0.98) 75%)",
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
