import React from "react";
import Link from "next/link";
import { CharlieplexingChallenge } from "./CharlieplexingChallenge";

export default function CharlieplexingExercise() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/exercises" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Exercises
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Charlieplexing Challenge
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          In Charlieplexing, microcontroller pins use Tri-State logic (HIGH, LOW, and High-Z) to control many LEDs. Test your understanding by routing the correct signals to light up specific LEDs in the circuit.
        </p>
        
        <CharlieplexingChallenge />
      </div>
    </div>
  );
}
