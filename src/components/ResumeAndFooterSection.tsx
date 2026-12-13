"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  X,
  FileText,
  Mail,
  Check,
  Instagram,
  Github,
  Sparkles,
  Palette,
} from "lucide-react";
import {
  EDUCATION,
  PROJECTS,
  SITE_PROFILE,
  TOOL_GROUPS,
  UI_LABELS,
} from "@/data/portfolio";
import { useTheme } from "@/context/LanguageContext";

function ResumePagePreview({ page }: { page: 1 | 2 }) {
  const { t, lang } = useTheme();

  if (page === 1) {
    return (
      <div className="w-full aspect-[1/1.414] bg-[var(--bg-elevated)] text-[var(--text-primary)] p-6 sm:p-8 flex flex-col justify-between text-left border border-[var(--border-subtle)] select-none">
        <div>
          {/* Top Accent Bar */}
          <div
            className="h-1.5 w-full rounded-full mb-5"
            style={{ backgroundImage: "var(--gradient-progress)" }}
          />

          {/* Name & Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="font-mono text-[10px] text-[var(--accent-1)] tracking-widest uppercase">
                GAME & CHARACTER DESIGNER
              </div>
              <h4 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] mt-0.5">
                {SITE_PROFILE.fullName}
              </h4>
              <p className="text-xs text-[var(--accent-2)] font-medium">
                &ldquo;{SITE_PROFILE.nickname}&rdquo; · {t(SITE_PROFILE.location)}
              </p>
            </div>
            <div className="text-right font-mono text-[9px] sm:text-[10px] text-[var(--text-muted)] space-y-0.5">
              <div>{SITE_PROFILE.email}</div>
              <div>YEAR 1 · GAMES & MEDIA</div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="mt-4">
            <div className="font-mono text-[10px] text-[var(--accent-1)] uppercase tracking-wider mb-1">
              {lang === "en" ? "Profile" : "แนะนำตัว"}
            </div>
            <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
              {t(SITE_PROFILE.resumeSummary)}
            </p>
          </div>

          {/* Education */}
          <div className="mt-4">
            <div className="font-mono text-[10px] text-[var(--accent-2)] uppercase tracking-wider mb-2">
              {t(UI_LABELS.education.title)}
            </div>
            <div className="space-y-2.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-2.5"
                >
                  <div className="flex justify-between gap-2 text-[11px] font-semibold text-[var(--text-primary)]">
                    <span className="truncate">{t(edu.school)}</span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[10px] text-[var(--text-secondary)] mt-0.5">
                    {t(edu.program)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Tools */}
          <div className="mt-4">
            <div className="font-mono text-[10px] text-[var(--accent-1)] uppercase tracking-wider mb-2">
              {t(UI_LABELS.tools.title)}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TOOL_GROUPS.slice(0, 4).map((g) => (
                <div
                  key={g.id}
                  className="rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-2"
                >
                  <div className="text-[10px] font-semibold text-[var(--accent-2)]">
                    {t(g.title)}
                  </div>
                  <div className="text-[9.5px] text-[var(--text-secondary)] mt-0.5">
                    {g.tools.map((x) => x.name).join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)] flex justify-between font-mono text-[9px] text-[var(--text-muted)]">
          <span>KATIB // PORTFOLIO RESUME</span>
          <span>PAGE 01 / 02</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[1/1.414] bg-[var(--bg-elevated)] text-[var(--text-primary)] p-6 sm:p-8 flex flex-col justify-between text-left border border-[var(--border-subtle)] select-none">
      <div>
        <div
          className="h-1.5 w-full rounded-full mb-5"
          style={{ backgroundImage: "var(--gradient-progress)" }}
        />

        <div className="font-mono text-[10px] text-[var(--accent-1)] uppercase tracking-wider mb-3">
          {lang === "en"
            ? "Selected Game & Character Projects"
            : "ผลงานออกแบบเกมและตัวละครที่คัดสรร"}
        </div>

        <div className="space-y-3">
          {PROJECTS.slice(0, 5).map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                  {p.title}
                </span>
                <span className="font-mono text-[9.5px] text-[var(--accent-1)]">
                  {p.timeline}
                </span>
              </div>
              <div className="text-[10px] text-[var(--accent-2)] mt-0.5">
                {t(p.subtitle)}
              </div>
              <p className="text-[10px] text-[var(--text-secondary)] mt-1 line-clamp-2 leading-relaxed">
                {t(p.summary)}
              </p>
              <div className="mt-1.5 font-mono text-[9px] text-[var(--text-muted)]">
                {p.tools.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border-subtle)] flex justify-between font-mono text-[9px] text-[var(--text-muted)]">
        <span>{SITE_PROFILE.fullName.toUpperCase()}</span>
        <span>PAGE 02 / 02</span>
      </div>
    </div>
  );
}

export function ResumeSection() {
  const { t } = useTheme();
  const [lightboxPage, setLightboxPage] = useState<1 | 2 | null>(null);
  const [zoom, setZoom] = useState(100);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lightboxPage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPage(null);
      if (e.key === "ArrowRight") setLightboxPage(2);
      if (e.key === "ArrowLeft") setLightboxPage(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxPage]);

  const lightboxNode = (
    <AnimatePresence>
      {lightboxPage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightboxPage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Zoom Lightbox"
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-lg flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setLightboxPage(null)}
            aria-label="Close resume zoom"
            className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full theme-glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Zoomable Sheet Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[82vh] overflow-auto flex justify-center p-2 no-scrollbar"
          >
            <div
              style={{
                width: `${Math.round((560 * zoom) / 100)}px`,
                maxWidth: "none",
              }}
              className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-200 shrink-0"
            >
              <ResumePagePreview page={lightboxPage} />
            </div>
          </div>

          {/* Floating Bottom Frosted Toolbar (< 1 / 2 > and - 100% +) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 theme-glass rounded-full px-4 py-2 border border-[var(--border-strong)] flex items-center gap-3 text-xs font-mono text-[var(--text-primary)]"
          >
            <div className="flex items-center gap-1.5 pr-3 border-r border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setLightboxPage(1)}
                disabled={lightboxPage === 1}
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] disabled:opacity-35"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-1.5">{lightboxPage} / 2</span>
              <button
                type="button"
                onClick={() => setLightboxPage(2)}
                disabled={lightboxPage === 2}
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] disabled:opacity-35"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(70, z - 15))}
                aria-label="Zoom out"
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)]"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="w-11 text-center text-[var(--accent-1)] font-bold">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(160, z + 15))}
                aria-label="Zoom in"
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)]"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                aria-label="Reset zoom"
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* RESUME SECTION */}
      <section
        id="resume"
        className="band-primary relative z-10 py-24 px-5 sm:px-8"
      >
        <div className="theme-divider absolute top-0 inset-x-0" />

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-1-soft)] border border-[var(--border-strong)] font-mono text-[11px] uppercase tracking-widest text-[var(--accent-1)] mb-3">
              <FileText className="w-3.5 h-3.5" />
              CURRICULUM VITAE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              {t(UI_LABELS.resume.title)}
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-2.5">
              {t(UI_LABELS.resume.subtitle)}
            </p>

            {/* Download PDF Button */}
            <div className="mt-6 flex flex-col items-center gap-2">
              <a
                href={SITE_PROFILE.resumePdfUrl}
                download="Katib-Itsada-Resume.pdf"
                className="spirit-hover inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-1)] text-[var(--accent-1-fg)] font-display font-bold text-sm transition-all shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>{t(UI_LABELS.resume.downloadPdf)}</span>
              </a>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {t(UI_LABELS.resume.sampleNotice)}
              </span>
            </div>
          </motion.div>

          {/* Side-by-Side Clickable Resume Page Thumbnails */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {([1, 2] as const).map((pageNum) => (
              <motion.button
                key={pageNum}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: pageNum * 0.08 }}
                onClick={() => {
                  setLightboxPage(pageNum);
                  setZoom(100);
                }}
                aria-label={`${t(UI_LABELS.resume.page)} ${pageNum}`}
                className="group relative rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-xl transition-all hover:-translate-y-1"
              >
                <ResumePagePreview page={pageNum} />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 rounded-full theme-glass border border-[var(--border-strong)] text-xs font-mono text-[var(--accent-1)] flex items-center gap-1.5">
                    <ZoomIn className="w-4 h-4" />
                    {t(UI_LABELS.resume.page)} {pageNum}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-SCREEN RESUME ZOOM LIGHTBOX (portaled to document.body so fixed positioning never breaks) */}
      {mounted ? createPortal(lightboxNode, document.body) : null}
    </>
  );
}

export function FooterSection() {
  const { t } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const renderSocialIcon = (key: string) => {
    switch (key) {
      case "instagram":
        return <Instagram className="w-5 h-5" />;
      case "artstation":
        return <Palette className="w-5 h-5" />;
      case "plooming":
        return <Sparkles className="w-5 h-5" />;
      case "github":
        return <Github className="w-5 h-5" />;
      default:
        return <Mail className="w-5 h-5" />;
    }
  };

  return (
    <footer
      id="contact"
      className="band-secondary relative z-10 pt-20 pb-20 px-5 sm:px-8"
    >
      <div className="theme-divider absolute top-0 inset-x-0" />

      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="theme-glass rounded-[2.2rem] p-8 sm:p-12 border border-[var(--border-strong)]"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-theme-gradient">
            {t(UI_LABELS.footer.heading)}
          </h2>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base mt-3 max-w-lg mx-auto">
            {t(UI_LABELS.footer.subheading)}
          </p>

          {/* Clickable Email with Copy Toast */}
          <div className="mt-6 flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="spirit-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--accent-1-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] font-mono text-xs sm:text-sm transition-all"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--accent-1)]" />
              ) : (
                <Mail className="w-4 h-4 text-[var(--accent-2)]" />
              )}
              <span>
                {copied ? t(UI_LABELS.footer.copied) : SITE_PROFILE.email}
              </span>
            </button>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {t(UI_LABELS.footer.copyHint)}
            </span>
          </div>

          {/* 5 Circular Social Buttons */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-3.5">
            {SITE_PROFILE.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target={soc.key === "email" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={soc.label}
                title={soc.label}
                className="spirit-hover w-12 h-12 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-1)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:scale-105 shadow-md"
              >
                {renderSocialIcon(soc.key)}
              </a>
            ))}
          </div>
        </motion.div>

        <p className="mt-8 font-mono text-xs text-[var(--text-muted)]">
          © 2026 {SITE_PROFILE.nickname} — {SITE_PROFILE.fullName}
        </p>
      </div>
    </footer>
  );
}

export default function ResumeAndFooterSection() {
  return (
    <>
      <ResumeSection />
      <FooterSection />
    </>
  );
}
