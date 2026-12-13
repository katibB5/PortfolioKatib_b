import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ploomming — It's coming",
  description: "Ploomming — It's coming",
  icons: {
    icon: "/images/plooming-logo.png",
  },
};

export default function PloomingPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-6 text-center select-none">
      <div className="flex flex-col items-center space-y-6">
        <img
          src="/images/plooming-logo.png"
          alt="Ploomming Logo"
          className="w-32 h-32 sm:w-44 sm:h-44 object-contain drop-shadow-[0_0_28px_rgba(255,255,255,0.22)]"
          draggable={false}
        />
        <div className="space-y-3">
          <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[0.14em] uppercase text-white">
            Ploomming
          </h1>
          <p className="font-mono text-xs sm:text-base tracking-[0.35em] uppercase text-white/75 animate-pulse">
            It&apos;s coming
          </p>
        </div>
      </div>
    </main>
  );
}
