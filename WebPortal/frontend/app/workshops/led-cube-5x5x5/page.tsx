import React from "react";
import Link from "next/link";
import LedCube5x5Studio from "./LedCube5x5Studio";

export default function LedCube5x5Page() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white min-w-full">
      <div className="mx-auto flex w-full flex-col gap-10 px-6 py-14">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/workshops"
                className="text-sm text-slate-600 dark:text-slate-400 transition hover:text-blue-300"
              >
                ← Back to workshops
              </Link>
              <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                Roboknox Workshop
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight">
              5×5×5 LED Cube Studio
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-slate-700 dark:text-slate-300">
              Design animation frames for a 5×5×5 LED cube (125 LEDs). Toggle
              LEDs layer by layer, build multi-frame sequences, and export
              ready-to-upload Arduino code.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">Advanced</span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">4–5 hours</span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">125 LEDs</span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">74HC595 shift registers</span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">Arduino Mega</span>
            </div>
          </div>

          {/* Cube icon */}
          <div className="rounded-3xl border border-blue-400/30 bg-blue-400/10 p-6">
            <svg viewBox="0 0 48 48" aria-hidden="true" className="h-14 w-14">
              <path
                d="M8 14 24 6l16 8-16 8-16-8Zm0 6 16 8v12L8 32V20Zm32 0L24 28v12l16-8V20Z"
                className="fill-blue-300"
              />
              <path
                d="M24 22 8 14m16 8 16-8"
                className="stroke-blue-200"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Studio */}
        <LedCube5x5Studio />
      </div>
    </div>
  );
}
