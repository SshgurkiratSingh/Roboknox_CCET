"use client";

import React from "react";
import Link from "next/link";
import { OhmsLawPlayground, LedResistorCalculator, ResistorDecoder } from "../../arduino-101/WorkshopTools";
import { LessonQuiz } from "../LessonQuiz";

export default function OhmsLawLesson() {
  const quizQuestions = [
    {
      id: "ohm1",
      question: "If you double the voltage in a circuit but keep the resistance the same, what happens to the current?",
      options: [
        "It stays the same.",
        "It is cut in half.",
        "It doubles.",
        "It drops to zero."
      ],
      correctIndex: 2,
      explanation: "According to Ohm's Law (I = V / R), Current is directly proportional to Voltage. If voltage (water pressure) doubles, the current (flow rate) also doubles."
    },
    {
      id: "ohm2",
      question: "You want to power a Red LED (Vf = 2V) from a 5V Arduino pin. You want 20mA (0.02A) of current. What resistor do you need?",
      options: [
        "100 Ohms",
        "150 Ohms",
        "250 Ohms",
        "10k Ohms"
      ],
      correctIndex: 1,
      explanation: "R = (Supply Voltage - LED Voltage) / Current. So, R = (5V - 2V) / 0.02A. R = 3 / 0.02 = 150 Ohms."
    },
    {
      id: "ohm3",
      question: "What happens if you connect a 5V pin directly to GND with a standard wire (0 Ohms resistance)?",
      options: [
        "Nothing, the circuit is complete.",
        "The current becomes mathematically infinite, causing a short circuit that will melt wires and fry the Arduino.",
        "The Arduino will enter sleep mode.",
        "Voltage drops to 0."
      ],
      correctIndex: 1,
      explanation: "I = V / R. If R is 0, then I = 5 / 0. Division by zero mathematically yields infinity. The power supply will dump maximum possible current, immediately overheating and destroying the components."
    }
  ];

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
              This is Ohm's Law. If you know two of these values, you can always calculate the third using algebra (I = V/R, or R = V/I).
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

        {/* Section 3: Engineering Constraints */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Real-World Engineering Constraints</h2>
          
          <h3>1. Power Dissipation (Watts)</h3>
          <p>
            When a resistor restricts current, that blocked energy doesn't just disappear—it turns into <strong>Heat</strong>. This is called power dissipation, measured in Watts.
          </p>
          <p>
            The formula is <code>Power (W) = Voltage Drop × Current</code>.
            Standard through-hole resistors (the ones with stripes) are usually rated for <strong>1/4 Watt (0.25W)</strong>. If you try to drop a massive 12V across a small resistor with high current, it will literally catch fire. Always ensure your calculated Wattage is below 0.25W for standard resistors!
          </p>

          <h3>2. Non-Linear Components</h3>
          <p>
            Ohm's law works perfectly for "Ohmic" components like resistors. However, LEDs are diodes—they are <strong>non-linear</strong>. An LED has virtually infinite resistance until you hit its "Forward Voltage" (~2V), at which point its resistance drops to almost zero. This is why you CANNOT power an LED directly without a resistor.
          </p>
        </section>

        {/* Section 4: LED Resistor Calculator */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Calculating LED Resistors</h2>
          <p>
            To calculate the required resistor, we need to know the LED's <strong>Forward Voltage (Vf)</strong>. This is the voltage the LED consumes just to turn on. Red LEDs use ~2V, while Blue LEDs use ~3V.
          </p>
          
          <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-xl my-8 font-mono text-sm">
            R = (Supply Voltage - LED Voltage) / Desired Current
          </div>
          
          <div className="bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm not-prose">
            <LedResistorCalculator />
          </div>
        </section>

        {/* Section 5: Reading Resistors */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Reading Resistor Color Codes</h2>
          <p>
            Resistors are too small to have numbers printed on them, so manufacturers use colored bands. A standard resistor has 4 bands: Digit 1, Digit 2, Multiplier, and Tolerance.
          </p>
          
          <div className="bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm mt-8 not-prose">
            <ResistorDecoder />
          </div>
        </section>

        {/* Section 6: Quiz */}
        <section className="mb-16">
          <LessonQuiz questions={quizQuestions} />
        </section>

      </div>
    </div>
  );
}
