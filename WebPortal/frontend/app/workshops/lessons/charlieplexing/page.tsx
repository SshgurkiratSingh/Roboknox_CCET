"use client";

import React from "react";
import Link from "next/link";
import { CharlieplexingChallenge } from "./CharlieplexingChallenge";
import { LessonQuiz } from "../LessonQuiz";

export default function CharlieplexingLesson() {
  const quizQuestions = [
    {
      id: "cp1",
      question: "What is 'Tri-State Logic'?",
      options: [
        "A logic gate with 3 inputs.",
        "A microcontroller pin that can be HIGH, LOW, or DISCONNECTED (High Impedance / INPUT).",
        "A 3-dimensional array of LEDs.",
        "A protocol used by 3-wire sensors."
      ],
      correctIndex: 1,
      explanation: "Standard digital logic is 2 states: HIGH or LOW. Tri-State logic adds a third state: High Impedance (disconnected). By setting a pin to INPUT mode, it effectively disconnects itself from the circuit, allowing Charlieplexing to work without lighting up unwanted LEDs."
    },
    {
      id: "cp2",
      question: "According to the Charlieplexing formula, what is the maximum number of LEDs you can control with just 4 pins?",
      options: [
        "4 LEDs",
        "8 LEDs",
        "12 LEDs",
        "16 LEDs"
      ],
      correctIndex: 2,
      explanation: "The formula is N * (N - 1). If you have 4 pins, that's 4 * (4 - 1) = 4 * 3 = 12 LEDs."
    },
    {
      id: "cp3",
      question: "What happens if you set a Charlieplexed pin to HIGH and it shares a wire with 5 different LEDs?",
      options: [
        "All 5 LEDs instantly turn on.",
        "Only the LED that also has its negative leg connected to a LOW pin will turn on. The others will stay off as long as their negative legs are set to INPUT (disconnected).",
        "The Arduino crashes.",
        "It depends on the color of the LEDs."
      ],
      correctIndex: 1,
      explanation: "This is the core magic of Charlieplexing! Even though 5 LEDs might share the same positive wire, a circuit requires a closed loop to ground. By setting the other pins to INPUT (High Impedance), we sever the path to ground for all LEDs except the one we specifically want."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Workshops
        </Link>
        
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2 block">Intermediate Lesson</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            Charlieplexing Challenge
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            How do you control 6 LEDs with only 3 wires? Learn the dark arts of Tri-State logic and exploit the physical properties of diodes.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Pin Shortage</h2>
          <p>
            An Arduino Uno only has about 20 usable IO pins. If you want to build an LED cube with 64 LEDs, you don't have enough pins to connect one wire to every single LED.
          </p>
          <p>
            Standard <strong>Multiplexing</strong> solves this by organizing LEDs into a grid (Rows and Columns). If you have 8 rows and 8 columns, you can control 64 LEDs using only 16 pins. But what if you could do even better?
          </p>
          <p>
            In 1995, Charlie Allen at Maxim Integrated proposed a clever trick: <strong>Charlieplexing</strong>. By exploiting the fact that LEDs only allow electricity to flow in one direction (because they are diodes) and utilizing "Tri-State Logic", you can control a massive number of LEDs with almost no pins.
          </p>
        </section>

        {/* Section 2: Engineering Math */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>The Formula</h2>
          <p>
            Charlieplexing allows you to control <code>N × (N - 1)</code> LEDs using <code>N</code> pins.
          </p>
          <ul>
            <li><strong>3 pins:</strong> 3 × 2 = 6 LEDs</li>
            <li><strong>4 pins:</strong> 4 × 3 = 12 LEDs</li>
            <li><strong>8 pins:</strong> 8 × 7 = 56 LEDs</li>
          </ul>
          <p>
            To achieve this, every pin must be connected to every other pin through two LEDs facing in opposite directions. This wiring matrix is incredibly dense and complex.
          </p>

          <h2>Tri-State Logic (The Secret Weapon)</h2>
          <p>
            A standard digital pin is either HIGH (5V) or LOW (0V). But Charlieplexing requires a third state: <strong>Disconnected</strong>.
          </p>
          <p>
            Microcontrollers have a state called "High Impedance" (Hi-Z). When you set an Arduino pin to `pinMode(INPUT)`, it internally disconnects itself from the circuit to listen without drawing current. Charlieplexing exploits this! By setting unused pins to INPUT, we can effectively remove them from the circuit, preventing unwanted LEDs from lighting up.
          </p>
        </section>

        {/* Section 3: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Challenge: The Matrix
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Below is a 3-pin Charlieplexing matrix. To light up an LED, you must set one pin to HIGH (source) and one pin to LOW (sink). The remaining pin <strong>MUST be set to INPUT</strong> to disconnect it. If you accidentally leave it LOW, multiple LEDs will turn on! See if you can light up each LED individually.
          </p>
          
          <div className="bg-white dark:bg-slate-900/50 p-6 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm not-prose">
            <CharlieplexingChallenge />
          </div>
        </section>

        {/* Section 4: Code Implementation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Arduino Code: Tri-State Flipping
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            To light up an LED, we must dynamically change the `pinMode` of the pins on the fly.
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`const int pinA = 2;
const int pinB = 3;
const int pinC = 4;

void setup() {
  // Start with all pins disconnected (High Impedance)
  pinMode(pinA, INPUT);
  pinMode(pinB, INPUT);
  pinMode(pinC, INPUT);
}

// Function to light up LED 1 (Between A and B)
void lightLED1() {
  // 1. Disconnect C
  pinMode(pinC, INPUT);
  
  // 2. Set A to OUTPUT HIGH (+5V)
  pinMode(pinA, OUTPUT);
  digitalWrite(pinA, HIGH);
  
  // 3. Set B to OUTPUT LOW (GND)
  pinMode(pinB, OUTPUT);
  digitalWrite(pinB, LOW);
}

void loop() {
  lightLED1();
  delay(1000);
  
  // To flash multiple LEDs, you must switch between them
  // extremely fast (Persistence of Vision), because Charlieplexing
  // can only safely light up one LED at a time!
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
