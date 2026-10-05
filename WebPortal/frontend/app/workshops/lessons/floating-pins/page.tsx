"use client";

import React from "react";
import Link from "next/link";
import { FloatingPinsVisualizer } from "./FloatingPinsVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function FloatingPinsLesson() {
  const quizQuestions = [
    {
      id: "float1",
      question: "What is a 'Floating Pin'?",
      options: [
        "A pin that is disconnected from the circuit board.",
        "A pin that is not connected to a defined voltage (VCC or GND) and picks up electrical noise.",
        "A pin used specifically for floating-point math operations.",
        "A pin that has broken off the microcontroller."
      ],
      correctIndex: 1,
      explanation: "Because microcontroller pins have extremely high impedance, a disconnected pin acts like an antenna. It 'floats' between 0V and 5V, picking up electromagnetic noise from the environment."
    },
    {
      id: "float2",
      question: "If you configure a pin with a Pull-Up resistor (INPUT_PULLUP), what does digitalRead() return when the button is NOT pressed?",
      options: [
        "LOW (0)",
        "HIGH (1)",
        "Random values",
        "It crashes the Arduino"
      ],
      correctIndex: 1,
      explanation: "A pull-up resistor 'pulls' the pin's voltage UP to 5V. Therefore, when the button is idle, the pin reads HIGH. Pressing the button connects it to ground, making it read LOW. The logic is inverted!"
    },
    {
      id: "float3",
      question: "Why do we use a 10kΩ resistor instead of a 10Ω resistor for a Pull-Up/Pull-Down?",
      options: [
        "10kΩ is cheaper than 10Ω.",
        "10kΩ prevents too much current from flowing when the button is pressed.",
        "10Ω is too small to fit on a breadboard.",
        "10Ω would pull the voltage down too slowly."
      ],
      correctIndex: 1,
      explanation: "When you press the button, you create a direct path between 5V and GND through the resistor. If you used a 10Ω resistor, I = 5V / 10Ω = 0.5 Amps (500mA), which wastes power and could burn the resistor. 10kΩ only draws 0.5mA, which is perfectly safe."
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
            Microcontroller input pins (like the ones on an Arduino or ESP32) have <strong>extremely high impedance</strong>. Impedance is like resistance, but for AC signals. High impedance means the pin draws almost zero current to read a voltage.
          </p>
          <p>
            Because it requires so little energy to flip the state of the pin, a wire left disconnected (just hanging in the air) acts as a literal antenna. It will pick up background electromagnetic radiation—the 50/60Hz AC hum from your wall outlets, fluorescent lights, or even static electricity from your fingers. The voltage on the pin will wildly fluctuate between 0V and 5V. We call this a <strong>"Floating"</strong> pin.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: Oscilloscope View
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Select <strong>"No Resistor"</strong> below to see what a floating pin looks like on an oscilloscope. Watch how random noise crosses the 2.5V logic threshold, causing phantom button presses. Then try fixing the circuit with a Pull-Up or Pull-Down.
          </p>
          
          <FloatingPinsVisualizer />
        </section>

        {/* Section 3: The Solution */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Tying it Down (The Solution)</h2>
          <p>
            To stop a pin from floating, we must give it a default "anchor" state when the button isn't pressed. We do this by connecting a resistor (usually 10kΩ) to either 5V or Ground. We use 10kΩ because it's strong enough to anchor the voltage, but weak enough to not waste power when the button is pressed.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 my-8">
            <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl">
              <h3 className="text-blue-500 mt-0">Pull-Down Resistor</h3>
              <p className="text-sm">Connects the pin to Ground through a resistor.</p>
              <ul className="text-sm">
                <li><strong>Idle:</strong> Pin reads LOW (0V).</li>
                <li><strong>Pressed:</strong> Power flows from 5V, overriding the weak resistor. Pin reads HIGH.</li>
              </ul>
              <p className="text-xs text-slate-500 italic mb-0">Logic is normal (Press = 1).</p>
            </div>
            
            <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl">
              <h3 className="text-red-500 mt-0">Pull-Up Resistor</h3>
              <p className="text-sm">Connects the pin to 5V through a resistor.</p>
              <ul className="text-sm">
                <li><strong>Idle:</strong> Pin reads HIGH (5V).</li>
                <li><strong>Pressed:</strong> Button connects direct to GND, overriding resistor. Pin reads LOW.</li>
              </ul>
              <p className="text-xs text-slate-500 italic mb-0">Logic is INVERTED (Press = 0).</p>
            </div>
          </div>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">The Internal Pull-Up</h3>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              Almost all modern microcontrollers have Pull-Up resistors built right into their silicon! You don't even need a physical resistor. You just need to activate it in your code using `INPUT_PULLUP`. (Note: Internal Pull-Downs are rare on Arduino Uno, but exist on ESP32).
            </p>
          </div>
        </section>

        {/* Section 4: Code */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Arduino Code Walkthrough
          </h2>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`void setup() {
  Serial.begin(9600);
  
  // WRONG: If no external resistor is wired, this pin will float!
  pinMode(2, INPUT);
  
  // CORRECT: Activates the Arduino's built-in 20kΩ pull-up resistor.
  // We don't need any external resistors for this pin!
  pinMode(3, INPUT_PULLUP);
}

void loop() {
  // Because we used a Pull-up, the logic is INVERTED!
  // LOW means the button is PRESSED. HIGH means it's NOT PRESSED.
  if (digitalRead(3) == LOW) {
    Serial.println("Button is pressed!");
  }
  
  // A small delay for debouncing (buttons physically bounce mechanically)
  delay(50);
}`}
            </pre>
          </div>
        </section>

        {/* Section 5: Quiz */}
        <section className="mb-16">
          <LessonQuiz questions={quizQuestions} />
        </section>

      </div>
    </div>
  );
}
