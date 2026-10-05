import React from "react";
import Link from "next/link";
import { ADCVisualizer } from "./ADCVisualizer";

export default function ADCExercise() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/exercises" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Exercises
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Analog vs. Digital (ADC)
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
          The real world is Analog (continuous), but microcontrollers are Digital (discrete). See how an Analog-to-Digital Converter (ADC) translates a smooth voltage curve into stepped binary integers.
        </p>
        
        <ADCVisualizer />
      </div>
    </div>
  );
}
