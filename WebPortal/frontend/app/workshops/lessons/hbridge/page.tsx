import React from "react";
import Link from "next/link";
import { HBridgeVisualizer } from "./HBridgeVisualizer";

export default function HBridgeExercise() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/exercises" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Exercises
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          H-Bridge Motor Driver
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
          An H-Bridge allows a microcontroller to spin a DC motor in both directions by reversing the polarity of the voltage applied to it. It consists of 4 electronic switches (transistors). Try flipping the switches below to drive the motor, but be careful not to cause a short circuit!
        </p>
        
        <HBridgeVisualizer />
      </div>
    </div>
  );
}
