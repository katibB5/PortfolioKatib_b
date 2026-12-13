"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

export type ThemeId = "exterior" | "creator" | "realme";
export type ExteriorLang = "en" | "th";
export type Lang = "en" | "th" | "th_heart";

export interface LocalizedText {
  en: string;
  th: string;
  th_heart?: string;
}

export interface ThemeTransitionState {
  from: ThemeId;
  to: ThemeId;
}

interface ThemeLanguageContextType {
  theme: ThemeId;
  lang: Lang;
  exteriorLang: ExteriorLang;
  hasEntered: boolean;
  visitedThemes: ThemeId[];
  isMuted: boolean;
  transition: ThemeTransitionState | null;
  markEntered: () => void;
  openCover: () => void;
  switchTheme: (next: ThemeId) => void;
  setExteriorLang: (nextLang: ExteriorLang) => void;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  toggleMute: () => void;
  t: (text: LocalizedText) => string;
}

const ThemeLanguageContext = createContext<
  ThemeLanguageContextType | undefined
>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("exterior");
  const [exteriorLang, setExteriorLangState] = useState<ExteriorLang>("en");
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [visitedThemes, setVisitedThemes] = useState<ThemeId[]>(["exterior"]);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [transition, setTransition] = useState<ThemeTransitionState | null>(
    null
  );

  const midTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Theme 1 (exterior) supports EN or TH; Theme 2 (creator) is TH only; Theme 3 (realme) is IS (th_heart) only
  const lang: Lang =
    theme === "exterior"
      ? exteriorLang
      : theme === "creator"
      ? "th"
      : "th_heart";

  // Sync data-theme & html lang attribute
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    html.lang = lang === "en" ? "en" : "th";
    if (theme === "exterior") {
      html.classList.remove("dark");
    } else {
      html.classList.add("dark");
    }
  }, [theme, lang]);

  useEffect(() => {
    return () => {
      if (midTimerRef.current) clearTimeout(midTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    };
  }, []);

  const switchTheme = useCallback(
    (next: ThemeId) => {
      if (next === theme) return;
      if (midTimerRef.current) clearTimeout(midTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);

      setTransition({ from: theme, to: next });

      const swapDelay =
        theme === "exterior" && (next === "creator" || next === "realme")
          ? 440
          : 280;
      const totalDuration =
        theme === "exterior" && (next === "creator" || next === "realme")
          ? 960
          : 660;

      midTimerRef.current = setTimeout(() => {
        setThemeState(next);
        setVisitedThemes((prev) =>
          prev.includes(next) ? prev : [...prev, next]
        );
      }, swapDelay);

      endTimerRef.current = setTimeout(() => {
        setTransition(null);
      }, totalDuration);
    },
    [theme]
  );

  const setExteriorLang = useCallback(
    (nextLang: ExteriorLang) => {
      setExteriorLangState(nextLang);
      if (theme !== "exterior") {
        switchTheme("exterior");
      }
    },
    [theme, switchTheme]
  );

  const setLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === "en") {
        setExteriorLang("en");
      } else if (nextLang === "th") {
        if (theme === "exterior") {
          setExteriorLangState("th");
        } else {
          switchTheme("creator");
        }
      } else {
        switchTheme("realme");
      }
    },
    [theme, setExteriorLang, switchTheme]
  );

  const toggleLang = useCallback(() => {
    if (theme === "exterior") {
      setExteriorLangState((prev) => (prev === "en" ? "th" : "en"));
    } else {
      const order: ThemeId[] = ["exterior", "creator", "realme"];
      const next = order[(order.indexOf(theme) + 1) % order.length];
      switchTheme(next);
    }
  }, [theme, switchTheme]);

  const markEntered = useCallback(() => {
    setHasEntered(true);
  }, []);

  const openCover = useCallback(() => {
    setHasEntered(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const t = useCallback(
    (text: LocalizedText) => {
      if (lang === "th_heart") {
        return text.th_heart ?? text.th;
      }
      return text[lang];
    },
    [lang]
  );

  return (
    <ThemeLanguageContext.Provider
      value={{
        theme,
        lang,
        exteriorLang,
        hasEntered,
        visitedThemes,
        isMuted,
        transition,
        markEntered,
        openCover,
        switchTheme,
        setExteriorLang,
        setLang,
        toggleLang,
        toggleMute,
        t,
      }}
    >
      {children}
    </ThemeLanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(ThemeLanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export const useTheme = useLanguage;
