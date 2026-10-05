import React from "react";
import Link from "next/link";
import { PWMVisualizer } from "./PWMVisualizer";

export default function PWMExercise() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/exercises" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Exercises
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          PWM Signal Generator
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
          Pulse Width Modulation (PWM) is a technique used to simulate an analog output using digital pins. By rapidly toggling a pin ON and OFF, we can control the average voltage delivered to a component like an LED or a Motor.
        </p>
        
        <PWMVisualizer />
      </div>
    </div>
  );
}
