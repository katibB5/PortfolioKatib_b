"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Globe, Home } from "lucide-react";
import { useTheme } from "@/context/LanguageContext";
import { SITE_PROFILE, THEME_META, UI_LABELS } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: "projects", label: UI_LABELS.nav.projects },
  { id: "achievements", label: UI_LABELS.nav.achievements },
  { id: "tools", label: UI_LABELS.nav.tools },
  { id: "beyond", label: UI_LABELS.nav.beyond },
  { id: "resume", label: UI_LABELS.nav.resume },
];

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, hasEntered, openCover, t } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [walkProgress, setWalkProgress] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: theme === "exterior" ? 120 : 200,
    damping: theme === "exterior" ? 26 : 30,
    restDelta: 0.001,
  });

  const showNavbar = hasEntered;

  useEffect(() => {
    if (theme === "realme") {
      setWalkProgress(null);
    }
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleWalkChange = (e: Event) => {
      const custom = e as CustomEvent<
        string | { id: string; progress?: number }
      >;
      if (typeof custom.detail === "string") {
        setActiveSection(custom.detail);
      } else if (custom.detail?.id) {
        setActiveSection(custom.detail.id);
        if (typeof custom.detail.progress === "number") {
          setWalkProgress(custom.detail.progress);
        }
      }
    };
    window.addEventListener("exterior-chamber-change", handleWalkChange);
    window.addEventListener("creator-node-change", handleWalkChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("exterior-chamber-change", handleWalkChange);
      window.removeEventListener("creator-node-change", handleWalkChange);
    };
  }, [theme]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      if (theme === "exterior") {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("exterior-jump-to", { detail: id }));
      } else if (theme === "creator") {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("creator-jump-to", { detail: id }));
      }
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar (Theta wave motion on Theme 1) */}
      <motion.div
        style={{
          scaleX:
            theme !== "realme" && walkProgress !== null ? undefined : scaleX,
          backgroundImage: "var(--gradient-progress)",
        }}
        animate={
          theme !== "realme" && walkProgress !== null
            ? { scaleX: Math.max(0.06, walkProgress) }
            : undefined
        }
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 h-[3.5px] origin-left z-50 transition-opacity duration-300 ${
          showNavbar ? "opacity-100" : "opacity-0"
        } ${theme === "exterior" ? "progress-theta-wave" : ""}`}
      />

      {/* Floating Frosted Glass Pill Navbar (hidden on one-time cover, visible after entering) */}
      <header
        className={`fixed top-4 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none transition-all duration-300 ${
          showNavbar
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          aria-hidden={!showNavbar}
          className={`${
            showNavbar ? "pointer-events-auto" : "pointer-events-none"
          } theme-glass rounded-full px-3 py-2 flex items-center gap-1.5 md:gap-2 max-w-5xl w-full md:w-auto justify-between`}
        >
          {/* Brand: [Home Icon] Katib — clicking returns directly to Home Cover */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openCover();
            }}
            title="Home Cover"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[var(--surface-subtle)] transition-colors group"
          >
            <Home className="w-4 h-4 text-[var(--accent-1)] group-hover:scale-110 transition-transform" />
            <span className="font-display font-bold tracking-tight text-[var(--text-primary)] text-sm md:text-base">
              {SITE_PROFILE.nickname}
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "text-[var(--accent-1)] bg-[var(--accent-1-soft)] border border-[var(--border-strong)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-transparent"
                  }`}
                >
                  {t(item.label)}
                </a>
              );
            })}
          </div>

          {/* Right Controls: Command Search + Mobile Hamburger */}
          <div className="flex items-center gap-1.5">
            {/* Search & Actions Command Palette Button */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Search & Actions"
              title="Search & Actions (Ctrl+K)"
              className="w-9 h-9 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-all"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden w-9 h-9 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-1)] flex items-center justify-center transition-colors"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {showNavbar && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-40 lg:hidden theme-glass rounded-3xl p-4 border border-[var(--border-strong)]"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? "bg-[var(--accent-1-soft)] text-[var(--accent-1)] border border-[var(--border-strong)]"
                        : "text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <span>{t(item.label)}</span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      #{item.id}
                    </span>
                  </a>
                );
              })}
              <div className="pt-2 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between px-2 text-xs text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[var(--accent-1)]" />
                  {t(THEME_META[theme].name)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="text-[var(--accent-1)] font-mono text-xs font-semibold"
                >
                  Ctrl + K
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
