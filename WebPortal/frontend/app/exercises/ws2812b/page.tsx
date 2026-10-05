import React from "react";
import Link from "next/link";
import { WS2812BVisualizer } from "./WS2812BVisualizer";

export default function WS2812BExercise() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/exercises" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Exercises
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Addressable LEDs (WS2812B)
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
          Unlike standard multiplexing, addressable LEDs like the WS2812B (NeoPixel) have an integrated circuit (IC) built right into them. They communicate via a single data line using a shift-register approach. Play with the visualizer below to see how color packets cascade down the strip.
        </p>
        
        <WS2812BVisualizer />
      </div>
    </div>
  );
}
