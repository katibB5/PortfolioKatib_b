"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { TOOL_GROUPS, UI_LABELS } from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";

export default function EducationAndToolsSection() {
  const { theme, t } = useTheme();

  const cardInitial =
    theme === "exterior"
      ? { opacity: 0, scale: 0.96, y: 14 }
      : theme === "creator"
      ? { opacity: 0, y: 20, rotate: -0.5 }
      : { opacity: 0, y: 14 };

  return (
    <section
      id="tools"
      className="band-primary relative z-10 py-24 px-5 sm:px-8"
    >
      <div className="theme-divider absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={cardInitial}
          whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-2-soft)] border border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-2)] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            LOADOUT & STACK
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            {t(UI_LABELS.tools.title)}
          </h2>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-2.5">
            {t(UI_LABELS.tools.subtitle)}
          </p>
        </motion.div>

        {/* 3x2 Grid of Tool Groups with Overlapping Circular Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOL_GROUPS.map((group, idx) => {
            const isPrimary = idx % 2 === 0;
            return (
              <motion.div
                key={group.id}
                initial={cardInitial}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="theme-card rounded-3xl p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                      isPrimary
                        ? "bg-[var(--accent-1-soft)] text-[var(--accent-1)] border-[var(--border-strong)]"
                        : "bg-[var(--accent-2-soft)] text-[var(--accent-2)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <span>✦</span>
                    <span>{t(group.title)}</span>
                  </span>
                </div>

                {/* Overlapping Circular Badges */}
                <div className="flex items-center flex-wrap pl-2.5">
                  {group.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="group/tool relative -ml-2.5 hover:z-20 transition-all duration-200 hover:-translate-y-1.5"
                    >
                      <div className="w-14 h-14 rounded-full bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] group-hover/tool:border-[var(--accent-1)] flex items-center justify-center font-mono font-bold text-xs shadow-md transition-all">
                        <span
                          className={
                            isPrimary
                              ? "text-[var(--accent-1)]"
                              : "text-[var(--accent-2)]"
                          }
                        >
                          {tool.short}
                        </span>
                      </div>
                      {/* Hover Tooltip */}
                      <div className="pointer-events-none opacity-0 group-hover/tool:opacity-100 transition-opacity absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-strong)] text-[11px] font-medium text-[var(--text-primary)] shadow-lg z-30">
                        {tool.name}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {group.tools.map((tool) => tool.name).join(" · ")}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Pull Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-14 text-center max-w-2xl mx-auto"
        >
          <p className="font-display italic text-lg sm:text-xl text-[var(--text-primary)]">
            {t(UI_LABELS.tools.quote)}
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
