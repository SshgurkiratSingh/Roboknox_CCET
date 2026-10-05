"use client";

import React from "react";
import Link from "next/link";
import { OhmsLawPlayground, LedResistorCalculator, ResistorDecoder } from "../../arduino-101/WorkshopTools";

export default function OhmsLawLesson() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Workshops
        </Link>
        
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2 block">Beginner Lesson</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            Ohm's Law & Resistors
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            The most fundamental rule of electronics. Learn how voltage, current, and resistance interact, and how to calculate the perfect resistor to stop your LEDs from exploding.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Big Three: Voltage, Current, Resistance</h2>
          <p>
            Think of electricity like water flowing through a pipe:
          </p>
          <ul>
            <li><strong>Voltage (V)</strong> is the water pressure. It's the force pushing electrons through the wire. Measured in Volts.</li>
            <li><strong>Current (I)</strong> is the flow rate. It's how many electrons are actually passing a point every second. Measured in Amperes (Amps or A).</li>
            <li><strong>Resistance (R)</strong> is the pipe's width. A narrow pipe restricts flow. Measured in Ohms (Ω).</li>
          </ul>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">The Golden Equation</h3>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white mb-0">
              V = I × R
            </p>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              This is Ohm's Law. If you know two of these values, you can always calculate the third.
            </p>
          </div>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Playground: Break the LED
          </h2>
          <p className="mb-8">
            Use the sliders below to adjust the voltage (pressure) and resistance (pipe width). Watch what happens to the current (flow) and the LED. A standard LED is happy at around 20mA. Go above 40mA, and you'll fry it!
          </p>
          
          <div className="bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <OhmsLawPlayground />
          </div>
        </section>

        {/* Section 3: The Real World (LED Resistors) */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Calculating LED Resistors</h2>
          <p>
            LEDs are "dumb" components. If you connect an LED directly to a 5V Arduino pin without a resistor, it will draw as much current as possible until it physically burns out. We use a resistor to "choke" the current to a safe level.
          </p>
          <p>
            To calculate the required resistor, we need to know the LED's <strong>Forward Voltage (Vf)</strong>. This is the voltage the LED consumes just to turn on. Red LEDs use ~2V, while Blue LEDs use ~3V.
          </p>
          
          <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-xl my-8 font-mono text-sm">
            R = (Supply Voltage - LED Voltage) / Desired Current
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-10 mb-6">LED Resistor Calculator</h3>
          <div className="bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm not-prose">
            <LedResistorCalculator />
          </div>
        </section>

        {/* Section 4: Reading Resistors */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Reading Resistor Color Codes</h2>
          <p>
            Resistors are too small to have numbers printed on them, so manufacturers use colored bands to indicate their resistance value. A standard resistor has 4 bands.
          </p>
          
          <div className="bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm mt-8 not-prose">
            <ResistorDecoder />
          </div>
        </section>

        {/* Common Pitfalls */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Common Pitfalls
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl">
              <h3 className="font-bold text-red-600 dark:text-red-400 mb-2 flex items-center gap-2">
                <span className="text-xl">🔥</span> Short Circuits
              </h3>
              <p className="text-sm text-red-900 dark:text-red-200">
                If you connect 5V directly to Ground (0 Ohms resistance), the current becomes infinite. This will immediately shut down your Arduino or melt your wires.
              </p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl">
              <h3 className="font-bold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
                <span className="text-xl">🔋</span> Power Ratings
              </h3>
              <p className="text-sm text-amber-900 dark:text-amber-200">
                Resistors have a maximum power rating (usually 1/4 Watt). If you put too much voltage across a small resistor, it will overheat and release the "magic smoke".
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
