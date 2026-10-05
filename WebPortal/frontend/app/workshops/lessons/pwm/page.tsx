"use client";

import React from "react";
import Link from "next/link";
import { PWMVisualizer } from "./PWMVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function PWMLesson() {
  const quizQuestions = [
    {
      id: "pwm1",
      question: "If a 5V PWM signal has a 50% Duty Cycle, what is the effective average voltage perceived by a motor?",
      options: [
        "5.0V",
        "2.5V",
        "0.0V",
        "10.0V"
      ],
      correctIndex: 1,
      explanation: "A 50% duty cycle means the pin is ON (5V) for half the time and OFF (0V) for half the time. Because the switching happens so fast, the motor's physical inertia averages this out to exactly half power, or 2.5V."
    },
    {
      id: "pwm2",
      question: "On a standard Arduino Uno, analogWrite() accepts values from 0 to 255. What value gives you a 25% Duty Cycle?",
      options: [
        "25",
        "64",
        "127",
        "255"
      ],
      correctIndex: 1,
      explanation: "Since the scale is 0 to 255, 25% of 255 is roughly 64 (255 * 0.25 = 63.75). Calling analogWrite(pin, 64) gives a 25% duty cycle."
    },
    {
      id: "pwm3",
      question: "Why do we use PWM to dim LEDs instead of just using a voltage divider or variable resistor?",
      options: [
        "Variable resistors are illegal.",
        "Resistors waste massive amounts of energy as heat. PWM is highly efficient because the transistor is either fully ON or fully OFF.",
        "PWM makes the LED colors more accurate.",
        "It's just easier to code."
      ],
      correctIndex: 1,
      explanation: "If you dim an LED by dropping voltage across a resistor, that lost energy is converted into pure heat, wasting battery life. PWM dims the LED by literally turning it off really fast. The transistor spends almost zero time in a 'half-open' resistive state, making it extremely power efficient."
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
            PWM Signal Generator
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            How do you get "half power" out of a digital pin that can only turn fully ON or fully OFF? Welcome to the magic of Pulse Width Modulation.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Digital Dilemma</h2>
          <p>
            Microcontrollers like the Arduino are strictly digital devices. Their output pins can only be in one of two states: <strong>HIGH (5 Volts)</strong> or <strong>LOW (0 Volts)</strong>. 
          </p>
          <p>
            So, how do we make an LED glow at exactly 50% brightness? How do we make a motor run at 25% speed? We can't tell the Arduino to output 2.5V, because it physically lacks the hardware to do so.
          </p>
          <p>
            The trick is to cheat human biology (and physics) by turning the pin on and off extremely fast. This technique is called <strong>Pulse Width Modulation (PWM)</strong>.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: Duty Cycle
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Adjust the slider below to change the "Duty Cycle" (the percentage of time the signal spends HIGH versus LOW). Watch how the oscilloscope changes, and see the resulting effect on the LED brightness and Motor speed.
          </p>
          
          <PWMVisualizer />
        </section>

        {/* Section 3: Engineering Math */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>Duty Cycle & Frequency</h2>
          
          <h3>Duty Cycle (%)</h3>
          <p>
            The Duty Cycle is simply the percentage of time the signal is HIGH during one complete cycle.
            <ul>
              <li><strong>0% Duty Cycle:</strong> Always OFF (0V average).</li>
              <li><strong>50% Duty Cycle:</strong> ON half the time, OFF half the time (2.5V average).</li>
              <li><strong>100% Duty Cycle:</strong> Always ON (5V average).</li>
            </ul>
          </p>
          
          <h3>Frequency (Hz)</h3>
          <p>
            Frequency is how many times this ON/OFF cycle happens per second. A standard Arduino PWM pin runs at roughly <strong>490 Hz</strong> (490 times a second). 
          </p>
          <p>
            Because the LED is flashing 490 times a second, the human eye cannot see the flicker due to <em>Persistence of Vision</em>. Instead, our brains average the light out, perceiving it as a steady, dimmed glow. Similarly, a motor's heavy physical rotor has too much inertia to stop and start 490 times a second, so it just spins at a smooth, reduced speed.
          </p>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">Why use PWM instead of a Resistor?</h3>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              <strong>Efficiency.</strong> If you use a variable resistor to dim a motor, the resistor blocks the voltage by turning it into massive amounts of heat (wasting your battery). PWM uses a transistor that is either fully ON (0 resistance) or fully OFF (infinite resistance). By never resting in the "middle", it dissipates very little heat, making it nearly 100% efficient.
            </p>
          </div>
        </section>

        {/* Section 4: Code Implementation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Arduino Code: analogWrite()
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            Even though the signal is actually digital (PWM), Arduino named the function <code>analogWrite()</code> because it <em>simulates</em> an analog voltage. The function takes a value from <strong>0 to 255</strong> (an 8-bit number).
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`// IMPORTANT: Not all pins support PWM! 
// On an Uno, only pins with a '~' next to them work (3, 5, 6, 9, 10, 11).
const int ledPin = 9; 

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // Fade IN (0 to 255)
  for (int brightness = 0; brightness <= 255; brightness++) {
    analogWrite(ledPin, brightness);
    delay(10); // Wait 10ms so we can see the fade
  }
  
  // Fade OUT (255 to 0)
  for (int brightness = 255; brightness >= 0; brightness--) {
    analogWrite(ledPin, brightness);
    delay(10);
  }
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
