"use client";

import React from "react";
import Link from "next/link";
import { HBridgeVisualizer } from "./HBridgeVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function HBridgeLesson() {
  const quizQuestions = [
    {
      id: "hb1",
      question: "What happens if you turn on switches S1 and S3 (the left side) at the same time in an H-Bridge?",
      options: [
        "The motor spins forward at double speed.",
        "The motor brakes instantly.",
        "You create a massive short circuit, instantly destroying the H-Bridge.",
        "The motor spins backward."
      ],
      correctIndex: 2,
      explanation: "S1 connects to VCC and S3 connects to GND. If both are closed simultaneously, you create a direct, zero-resistance path from power to ground. This is called 'Shoot-Through' and it will instantly blow up the transistors."
    },
    {
      id: "hb2",
      question: "Which switch combination makes the motor spin FORWARD?",
      options: [
        "S1 and S2",
        "S1 and S4 (Diagonal)",
        "S3 and S4",
        "All four switches"
      ],
      correctIndex: 1,
      explanation: "Closing S1 and S4 creates a diagonal path, allowing current to flow from left-to-right through the motor."
    },
    {
      id: "hb3",
      question: "Why do we use an H-Bridge instead of just plugging the motor directly into the Arduino?",
      options: [
        "An Arduino can only spin a motor in one direction, and it cannot provide enough current.",
        "An Arduino doesn't have PWM.",
        "Motors run on AC current.",
        "H-Bridges are cheaper than wires."
      ],
      correctIndex: 0,
      explanation: "An Arduino pin can only output a tiny amount of current (20mA). Most motors require hundreds of milliamps. The Arduino would fry instantly. Furthermore, to reverse the motor, you must physically reverse the polarity (flip + and -), which an Arduino cannot do by itself. An H-Bridge solves both problems."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors mb-8 inline-block">
          &larr; Back to Workshops
        </Link>
        
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2 block">Intermediate Lesson</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            H-Bridge Motor Driver
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            How do you make a robot drive backwards without manually unplugging the battery and flipping the wires? Enter the H-Bridge.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Reversing Problem</h2>
          <p>
            Standard DC motors are incredibly simple: connect power and ground, and they spin. If you want them to spin the opposite direction, you just reverse the wires. 
          </p>
          <p>
            But how do we do that electronically with code? A microcontroller pin can output 5V or 0V, but it can't magically swap places with the Ground pin. We need a special circuit that acts like four electronic railway switches. Because this circuit looks like the letter "H" when drawn on paper, it's called an <strong>H-Bridge</strong>.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: The Switches
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            An H-Bridge uses 4 transistors (labeled S1 through S4) acting as switches. Click the switches below to direct the flow of current. Try to make the motor spin forward, backward, and brake. But be careful—if you create a short circuit, you lose!
          </p>
          
          <HBridgeVisualizer />
        </section>

        {/* Section 3: Engineering Constraints */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>Real-World Engineering Constraints</h2>
          
          <h3>Shoot-Through (The Explosion)</h3>
          <p>
            If you close <strong>S1 and S3</strong> (or S2 and S4) at the same time, you create a direct path from the battery positive to battery negative, bypassing the motor entirely. This is a massive short circuit known as <strong>Shoot-Through</strong>. The transistors will instantly overheat, smoke, and permanently fail. Modern H-Bridge ICs (like the L298N) have built-in logic gates to physically prevent this from happening, even if your code tries to do it.
          </p>

          <h3>Active Braking vs Coasting</h3>
          <p>
            If you open all 4 switches, the motor is disconnected. However, due to physical momentum, the wheels will keep rolling for a few feet. This is called <strong>Coasting</strong>.
          </p>
          <p>
            If you want the robot to stop <em>instantly</em>, you can close S3 and S4 (the bottom two switches). This connects the two motor terminals directly to each other (shorting the motor). Because a spinning motor acts as a generator, shorting it forces it to fight its own magnetic field, causing it to lock up instantly. This is called <strong>Active Braking</strong>.
          </p>
        </section>

        {/* Section 4: Code Implementation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Code: Driving an L298N
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            The L298N is a very common H-Bridge module. It requires three pins per motor: IN1 and IN2 control the direction (the switches), and EN1 controls the speed (using PWM).
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`// Motor A Connections
int enA = 9;   // Speed control (PWM pin)
int in1 = 8;   // Direction pin 1
int in2 = 7;   // Direction pin 2

void setup() {
  pinMode(enA, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
}

void loop() {
  // 1. Move Forward (in1 HIGH, in2 LOW)
  digitalWrite(in1, HIGH);
  digitalWrite(in2, LOW);
  analogWrite(enA, 255); // Full speed (100% PWM)
  delay(2000);
  
  // 2. Active Brake (Both LOW)
  digitalWrite(in1, LOW);
  digitalWrite(in2, LOW);
  delay(1000);
  
  // 3. Move Backward (in1 LOW, in2 HIGH)
  digitalWrite(in1, LOW);
  digitalWrite(in2, HIGH);
  analogWrite(enA, 128); // Half speed (50% PWM)
  delay(2000);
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
