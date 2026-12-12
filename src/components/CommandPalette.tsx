"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  Download,
  Copy,
  Check,
  Sparkles,
  Hash,
  FolderKanban,
} from "lucide-react";
import { ThemeId, useTheme } from "@/context/LanguageContext";
import {
  PROJECTS,
  ProjectItem,
  SITE_PROFILE,
  THEME_META,
  UI_LABELS,
} from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const SECTIONS = [
  { id: "hero", label: { en: "Top / Hero", th: "ด้านบนสุด / แนะนำตัว" } },
  { id: "projects", label: UI_LABELS.nav.projects },
  { id: "achievements", label: UI_LABELS.nav.achievements },
  { id: "education", label: UI_LABELS.nav.education },
  { id: "tools", label: UI_LABELS.nav.tools },
  { id: "how-i-work", label: UI_LABELS.nav.howIWork },
  { id: "beyond", label: UI_LABELS.nav.beyond },
  { id: "resume", label: UI_LABELS.nav.resume },
];

const THEMES: ThemeId[] = ["exterior", "creator", "realme"];

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const { theme, switchTheme, t } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    if (!normalized) return PROJECTS;
    return PROJECTS.filter((p) => {
      const hay = [
        p.title,
        p.subtitle.en,
        p.subtitle.th,
        p.summary.en,
        p.summary.th,
        p.primaryCategory,
        ...p.tools,
        ...p.hashtags,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(normalized);
    });
  }, [normalized]);

  const matchedSections = useMemo(() => {
    if (!normalized) return SECTIONS;
    return SECTIONS.filter(
      (s) =>
        s.label.en.toLowerCase().includes(normalized) ||
        s.label.th.toLowerCase().includes(normalized) ||
        s.id.includes(normalized)
    );
  }, [normalized]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search & Actions"
            className="w-full max-w-2xl theme-glass rounded-3xl border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-subtle)]">
              <Search className="w-5 h-5 text-[var(--accent-1)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI_LABELS.commandPalette.placeholder)}
                className="w-full bg-transparent text-[var(--text-primary)] placeholder-[var(--text-muted)] text-sm sm:text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[62vh] overflow-y-auto p-4 space-y-5">
              {/* 3-Persona Theme Switcher */}
              {!normalized && (
                <div>
                  <div className="px-3 mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-1)] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Switch Persona & Language</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {THEMES.map((id) => {
                      const meta = THEME_META[id];
                      const active = theme === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            switchTheme(id);
                            onClose();
                          }}
                          className={`px-3.5 py-2.5 rounded-2xl border text-left transition-all ${
                            active
                              ? "bg-[var(--accent-1-soft)] border-[var(--border-strong)] text-[var(--text-primary)]"
                              : "bg-[var(--surface-subtle)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>
                              {meta.shortCode}. {t(meta.name)}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--accent-1)]">
                              {meta.langBadge}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              {!normalized && (
                <div>
                  <div className="px-3 mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
                    {t(UI_LABELS.commandPalette.actions)}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[var(--surface-subtle)] hover:bg-[var(--accent-1-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left text-xs font-medium text-[var(--text-primary)] transition-all"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                      )}
                      <span>
                        {copied
                          ? t(UI_LABELS.footer.copied)
                          : t(UI_LABELS.commandPalette.copyEmail)}
                      </span>
                    </button>

                    <a
                      href={SITE_PROFILE.resumePdfUrl}
                      download
                      onClick={onClose}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[var(--surface-subtle)] hover:bg-[var(--accent-1-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left text-xs font-medium text-[var(--text-primary)] transition-all"
                    >
                      <Download className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                      <span>{t(UI_LABELS.commandPalette.downloadResume)}</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Projects */}
              {matchedProjects.length > 0 && (
                <div>
                  <div className="px-3 mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-1)]">
                    {t(UI_LABELS.commandPalette.projects)} ({matchedProjects.length})
                  </div>
                  <div className="space-y-1">
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-[var(--surface-subtle)] border border-transparent hover:border-[var(--border-strong)] text-left transition-all group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            className="w-11 h-8 rounded-lg object-cover border border-[var(--border-subtle)] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-1)] truncate">
                              {project.title}
                            </div>
                            <div className="text-xs text-[var(--text-muted)] truncate">
                              {t(project.subtitle)}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                          {t(UI_LABELS.projects.categories[project.primaryCategory])}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigate Sections */}
              {matchedSections.length > 0 && (
                <div>
                  <div className="px-3 mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t(UI_LABELS.commandPalette.navigate)}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {matchedSections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        onClick={onClose}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-1)] transition-colors"
                      >
                        <Hash className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                        <span className="truncate">{t(sec.label)}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Social */}
              {!normalized && (
                <div>
                  <div className="px-3 mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t(UI_LABELS.commandPalette.social)}
                  </div>
                  <div className="flex flex-wrap gap-2 px-1">
                    {SITE_PROFILE.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target={soc.key === "email" ? undefined : "_blank"}
                        rel="noreferrer"
                        onClick={onClose}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--accent-1-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs text-[var(--text-primary)] transition-all"
                      >
                        <span>{soc.label}</span>
                        <ArrowUpRight className="w-3 h-3 text-[var(--accent-1)]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {matchedProjects.length === 0 && matchedSections.length === 0 && (
                <div className="py-10 text-center text-[var(--text-muted)] text-sm flex flex-col items-center gap-2">
                  <FolderKanban className="w-7 h-7 opacity-50" />
                  <span>{t(UI_LABELS.commandPalette.noResults)}</span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
