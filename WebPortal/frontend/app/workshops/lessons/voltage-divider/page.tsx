"use client";

import React from "react";
import Link from "next/link";
import { VoltageDividerVisualizer } from "./VoltageDividerVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function VoltageDividerLesson() {
  const quizQuestions = [
    {
      id: "vd1",
      question: "If Vin is 12V, R1 is 10kΩ, and R2 is 10kΩ, what is Vout?",
      options: [
        "12V",
        "10V",
        "6V",
        "0V"
      ],
      correctIndex: 2,
      explanation: "Because R1 and R2 are identical (10k each), the voltage is divided perfectly in half. 12V / 2 = 6V."
    },
    {
      id: "vd2",
      question: "Why should you NEVER use a voltage divider to step down 12V to power a 5V motor?",
      options: [
        "Because it's illegal in most countries.",
        "Because motors only run on AC current.",
        "Voltage dividers cannot supply high current. The resistors will overheat and catch fire.",
        "The math doesn't work for motors."
      ],
      correctIndex: 2,
      explanation: "Voltage dividers are for signaling only. If you attach a motor to Vout, the motor's low resistance becomes parallel with R2, destroying the ratio. Furthermore, the massive current drawn by the motor would have to pass through R1, causing R1 to instantly overheat and burn up."
    },
    {
      id: "vd3",
      question: "If R1 is a Light Dependent Resistor (LDR), and light hits it, its resistance drops. What happens to Vout?",
      options: [
        "Vout goes DOWN.",
        "Vout goes UP.",
        "Vout stays the same.",
        "It explodes."
      ],
      correctIndex: 1,
      explanation: "Looking at Vout = Vin * (R2 / (R1 + R2)). If R1 gets smaller, the denominator gets smaller, meaning the overall fraction gets larger. Therefore, Vout goes UP when light hits the LDR."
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
            Voltage Dividers & Sensors
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            How do you read a 12V battery with a 5V Arduino without blowing it up? Learn how to drop high voltages to safe levels using just two resistors.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Input Problem</h2>
          <p>
            An Arduino's Analog pin can only safely read voltages between 0V and 5V. If you feed it 12V (like from a car battery or a robotics LiPo battery), you will instantly fry the microcontroller. So how do we monitor a 12V battery's health?
          </p>
          <p>
            Similarly, many basic sensors (like Photoresistors / LDRs, Thermistors for temperature, or Flex sensors) don't output a voltage at all; they just change their <em>physical resistance</em> based on the environment. An Arduino can't read resistance directly—it can only read voltage (via its ADC). 
          </p>
          <p>
            The solution to both problems is the <strong>Voltage Divider</strong> circuit. By placing two resistors in series, the total voltage is "divided" proportionally across them.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: The Ratio
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Play with the input voltage and the two resistor values. Watch how the output voltage (measured precisely between the two resistors) changes in response. Notice that if you make R1 larger, Vout goes down. If you make R2 larger, Vout goes up.
          </p>
          
          <VoltageDividerVisualizer />
        </section>

        {/* Section 3: Engineering Math */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>The Ratio Equation</h2>
          <p>
            The output voltage depends entirely on the <em>ratio</em> of the two resistors, not their absolute values. If R1 and R2 are identical (e.g., both 10kΩ or both 100Ω), the output voltage will always be exactly half of the input voltage.
          </p>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">The Formula</h3>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white mb-0">
              Vout = Vin × [ R2 / (R1 + R2) ]
            </p>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              Always measure Vout across R2 (the resistor connected to Ground).
            </p>
          </div>
          
          <h3>Why use 10kΩ instead of 10Ω?</h3>
          <p>
            If the ratio is all that matters, why not use two 10Ω resistors? If Vin is 12V, two 10Ω resistors will draw <code>I = 12V / 20Ω = 0.6 Amps</code>. That's a lot of current! The resistors will dissipate over 7 Watts of heat and instantly catch fire. By using two 10kΩ resistors instead, the current is only <code>0.0006 Amps</code>, which keeps everything perfectly cool while providing the exact same Vout.
          </p>
        </section>

        {/* Section 4: Code Implementation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Code: Reading a Light Sensor
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            If you replace R1 with a Light Dependent Resistor (LDR), the resistance of R1 will drop when it gets bright. According to the formula, if R1 goes down, Vout goes UP. Let's read it with analogRead:
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`const int sensorPin = A0; // Connect Vout to A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  // Read the 10-bit analog value (0 to 1023)
  // 0 = 0 Volts, 1023 = 5 Volts
  int adc_value = analogRead(sensorPin);
  
  // Math: Convert it back to a real voltage
  float voltage = adc_value * (5.0 / 1023.0);
  
  Serial.print("ADC: ");
  Serial.print(adc_value);
  Serial.print(" | Voltage: ");
  Serial.print(voltage);
  Serial.println("V");
  
  delay(100);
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
