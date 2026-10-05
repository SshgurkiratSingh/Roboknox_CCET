import React from "react";
import Link from "next/link";
import { MultiplexingVisualizer } from "./MultiplexingVisualizer";
import { CharlieplexingVisualizer } from "./CharlieplexingVisualizer";

export default function MultiplexingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300">
      <div className="mx-auto max-w-5xl px-6 py-14 flex flex-col gap-16">
        
        {/* ── Header ── */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition">
              ← Back to workshops
            </Link>
            <span className="rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-500">
              Intermediate
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Multiplexing & <span className="text-blue-500">Charlieplexing</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            When you want to control 64 LEDs, you don't need a microcontroller with 64 pins! Learn how to drive massive arrays of LEDs using only a few pins by exploiting human visual limits (Persistence of Vision) and Tri-State Logic (High-Z).
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {["Matrix Scanning", "Persistence of Vision", "Charlieplexing", "Tri-state Logic (High-Z)", "2 hours"].map((t) => (
              <span key={t} className="rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-slate-600 dark:text-slate-400">{t}</span>
            ))}
          </div>
        </header>

        {/* ── Standard Multiplexing Theory ── */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
            1. Matrix Multiplexing
          </h2>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="leading-relaxed">
              Standard multiplexing arranges LEDs into a grid of <strong>Rows</strong> and <strong>Columns</strong>. To control a 3x3 grid (9 LEDs), you only need 3 Row pins and 3 Column pins (6 pins total instead of 9).
            </p>
            <p className="leading-relaxed">
              The trick is that we can only power one row at a time. The microcontroller rapidly scans through the rows, turning on the desired LEDs in Row 1, then Row 2, then Row 3, and repeats. Because it happens so fast (hundreds of times per second), our eyes blend the flashing lights into a single, steady image. This is called <strong>Persistence of Vision</strong>.
            </p>
          </div>
          
          <MultiplexingVisualizer />
        </section>

        {/* ── Charlieplexing Theory ── */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
            2. Charlieplexing
          </h2>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="leading-relaxed">
              Charlieplexing takes pin-efficiency to the extreme. It allows you to control <code>n * (n - 1)</code> LEDs with just <code>n</code> pins. For example, 3 pins can control 6 LEDs, and 4 pins can control 12 LEDs!
            </p>
            <p className="leading-relaxed">
              It achieves this by exploiting the <strong>Tri-State Logic</strong> of a microcontroller. A pin isn't just limited to <code>HIGH</code> (5V) and <code>LOW</code> (0V). We can configure it as an <code>INPUT</code>, which puts the pin in a <strong>High-Z (High Impedance)</strong> state. In High-Z, the pin acts like it's completely disconnected, allowing us to isolate specific parts of the circuit without shorting others out.
            </p>
          </div>
          
          <CharlieplexingVisualizer />
          
          <div className="mt-8 p-6 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ready to test your knowledge?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Jump into our interactive exercise to practice routing Charlieplexing signals.</p>
            </div>
            <Link href="/exercises/charlieplexing" className="shrink-0 px-6 py-3 rounded-full bg-blue-500 text-white font-bold hover:bg-blue-400 transition-colors">
              Start Exercise
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
