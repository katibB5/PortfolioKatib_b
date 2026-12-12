import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "var(--font-thai)", "sans-serif"],
        sans: ["var(--font-sans)", "var(--font-thai)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        cyber: {
          black: "#06060B",
          surface: "#0C0C16",
          card: "#111120",
          green: "#00FF9D",
          "green-bright": "#39FF14",
          purple: "#B026FF",
          violet: "#9333EA",
          pink: "#E879F9",
        },
      },
      boxShadow: {
        "neon-green": "0 0 24px rgba(0, 255, 157, 0.28), 0 0 60px rgba(0, 255, 157, 0.08)",
        "neon-purple": "0 0 24px rgba(176, 38, 255, 0.32), 0 0 60px rgba(176, 38, 255, 0.1)",
        "cyber-glass": "0 12px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-medium": "floatMedium 5.5s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "scanline": "scanline 8s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-14px) translateX(6px)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(3deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.06)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
