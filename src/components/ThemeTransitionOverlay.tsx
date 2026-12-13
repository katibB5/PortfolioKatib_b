"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

/**
 * Lightweight Framer Motion theme transition overlays:
 * - Theme 1 -> Theme 2: Light fades -> center silhouette/particle convergence -> green energy burst
 * - Theme 1 -> Theme 3: White void flash -> dark rain/puddle sink effect
 * - Any other switch: Clean persona-tinted veil transition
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
          transition={{ duration: 0.18 }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex items-center justify-center"
        >
          {/* THEME 1 -> THEME 2: Neural synapse convergence -> 1,000ms electric brainwave burst */}
          {transition.from === "exterior" && transition.to === "creator" && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.96, 0.96, 0] }}
                transition={{ duration: 0.95, times: [0, 0.25, 0.68, 1] }}
                className="absolute inset-0 bg-[#030a05]"
              />
              {/* Converging neural dendrite web */}
              <motion.svg
                viewBox="0 0 400 400"
                fill="none"
                initial={{ scale: 2.2, opacity: 0.1, rotate: -12 }}
                animate={{ scale: [2.2, 0.85, 1.35], opacity: [0.1, 1, 0], rotate: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="relative w-80 h-80"
              >
                <path
                  d="M200 200 C160 150, 90 160, 40 90 M200 200 C240 140, 310 155, 360 85 M200 200 C140 230, 100 285, 35 320 M200 200 C260 235, 300 285, 365 320 M200 200 L200 35 M200 200 L200 365"
                  stroke="#32e875"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="42"
                  stroke="#c9f26b"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              </motion.svg>
              {/* Electric 1,000ms green neural burst */}
              <motion.div
                initial={{ scale: 0.1, opacity: 0 }}
                animate={{ scale: [0.1, 4.6], opacity: [0, 0.95, 0] }}
                transition={{ delay: 0.36, duration: 0.56, ease: "easeOut" }}
                className="absolute w-64 h-64 rounded-full blur-xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(201,242,107,0.95) 0%, rgba(50,232,117,0.75) 38%, rgba(6,16,9,0) 75%)",
                }}
              />
            </>
          )}

          {/* THEME 1 -> THEME 3: White void flash -> dark rain / puddle sink */}
          {transition.from === "exterior" && transition.to === "realme" && (
            <>
              {/* White void flash */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.38, times: [0, 0.45, 1] }}
                className="absolute inset-0 bg-white"
              />
              {/* Dark rain & puddle sink curtain */}
              <motion.div
                initial={{ y: "-100%", opacity: 0.9 }}
                animate={{ y: ["-100%", "0%", "0%"], opacity: [0.95, 0.98, 0] }}
                transition={{ delay: 0.22, duration: 0.72, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#030207]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-75deg, rgba(192,132,252,0.28) 0px, rgba(192,132,252,0.28) 2px, transparent 2px, transparent 26px)",
                }}
              />
              {/* Expanding neon-purple puddle ripple */}
              <motion.div
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: [0.2, 3.2], opacity: [0, 0.9, 0] }}
                transition={{ delay: 0.38, duration: 0.55, ease: "easeOut" }}
                className="absolute w-64 h-64 rounded-full border-4 border-[#b026ff] shadow-[0_0_60px_rgba(192,132,252,0.75)]"
              />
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
