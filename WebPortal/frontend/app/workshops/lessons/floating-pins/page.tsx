"use client";

import React from "react";
import Link from "next/link";
import { FloatingPinsVisualizer } from "./FloatingPinsVisualizer";

export default function FloatingPinsLesson() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Workshops
        </Link>
        
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2 block">Beginner Lesson</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            Floating Pins (Pull-up / Pull-down)
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Why does your Arduino think a button is being pressed when you haven't even touched it? Learn about "Floating Pins" and how to tie them down with resistors.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Antenna Problem</h2>
          <p>
            Microcontroller input pins (like the ones on an Arduino or ESP32) have extremely high impedance. This means it takes almost zero energy to change their voltage.
          </p>
          <p>
            If a pin isn't connected to <em>anything</em> (it's just a wire hanging in the air), it acts like an antenna. It will pick up background electromagnetic noise from the room, fluorescent lights, or your own body, causing the voltage to wildly fluctuate between 0V and 5V. We call this a <strong>"Floating"</strong> pin.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Sandbox
          </h2>
          <p className="mb-8">
            Select <strong>"No Resistor"</strong> below to see what a floating pin looks like on an oscilloscope. Then try fixing the circuit by selecting a <strong>Pull-Up</strong> or <strong>Pull-Down</strong> resistor.
          </p>
          
          <FloatingPinsVisualizer />
        </section>

        {/* Section 3: The Solution */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Tying it Down</h2>
          <p>
            To stop a pin from floating, we must give it a default state when the button isn't pressed. We do this by connecting a resistor (usually 10kΩ) to either 5V or Ground.
          </p>
          <ul>
            <li><strong>Pull-Down Resistor:</strong> Connects the pin to Ground through a resistor. When the button is NOT pressed, the pin reads LOW (0V). When pressed, power flows from 5V, overriding the resistor, and the pin reads HIGH.</li>
            <li><strong>Pull-Up Resistor:</strong> Connects the pin to 5V through a resistor. When the button is NOT pressed, the pin reads HIGH (5V). When pressed, the circuit connects to Ground, overriding the resistor, and the pin reads LOW.</li>
          </ul>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">The Internal Pull-Up</h3>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              Almost all modern microcontrollers have Pull-Up resistors built right into their silicon! You don't even need a physical resistor. You just need to activate it in your code.
            </p>
          </div>
        </section>

        {/* Section 4: Code */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Arduino Code
          </h2>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`void setup() {
  // WRONG: If no external resistor is used, this pin will float!
  pinMode(2, INPUT);
  
  // CORRECT: Activates the Arduino's built-in 20kΩ pull-up resistor
  pinMode(3, INPUT_PULLUP);
}

void loop() {
  // Because we used a Pull-up, the logic is INVERTED!
  // LOW means the button is PRESSED. HIGH means it's NOT PRESSED.
  if (digitalRead(3) == LOW) {
    Serial.println("Button is pressed!");
  }
}`}
            </pre>
          </div>
        </section>

      </div>
    </div>
  );
}
