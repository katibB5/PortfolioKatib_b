import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ploomming — It's coming",
  description: "Ploomming — It's coming",
};

export default function PloomingPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-6 text-center select-none">
      <div className="space-y-4">
        <h1 className="font-display font-bold text-5xl sm:text-7xl tracking-tight text-white">
          Ploomming
        </h1>
        <p className="font-mono text-sm sm:text-lg tracking-[0.3em] uppercase text-white/75 animate-pulse">
          It&apos;s coming
        </p>
      </div>
    </main>
  );
}
