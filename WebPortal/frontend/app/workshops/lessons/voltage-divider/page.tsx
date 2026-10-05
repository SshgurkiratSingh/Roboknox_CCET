"use client";

import React from "react";
import Link from "next/link";
import { VoltageDividerVisualizer } from "./VoltageDividerVisualizer";

export default function VoltageDividerLesson() {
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
          <h2>The Problem with Sensors</h2>
          <p>
            An Arduino's Analog pin can only safely read voltages between 0V and 5V. If you feed it 12V, you will instantly fry the microcontroller. So how do we monitor a 12V car battery?
          </p>
          <p>
            Similarly, many sensors (like Photoresistors / LDRs or Thermistors) don't output a voltage at all; they just change their <em>resistance</em>. An Arduino can't read resistance directly—it can only read voltage. 
          </p>
          <p>
            The solution to both problems is the <strong>Voltage Divider</strong> circuit. By placing two resistors in series, the total voltage is "divided" proportionally across them.
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Sandbox: The Divider
          </h2>
          <p className="mb-8">
            Play with the input voltage and the two resistor values. Watch how the output voltage (measured precisely between the two resistors) changes in response. 
          </p>
          
          <VoltageDividerVisualizer />
        </section>

        {/* Section 3: The Math */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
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
        </section>

        {/* Section 4: Code */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Reading an LDR (Light Sensor)
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            If you replace R1 with a Light Dependent Resistor (LDR), the resistance of R1 will drop when it gets bright. According to the formula, if R1 goes down, Vout goes UP. Here is how you read that changing voltage in code:
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`const int sensorPin = A0; // Connect Vout to A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  // Read the 10-bit analog value (0 to 1023)
  int sensorValue = analogRead(sensorPin);
  
  // Convert it back to a real voltage
  float voltage = sensorValue * (5.0 / 1023.0);
  
  Serial.print("Voltage: ");
  Serial.print(voltage);
  Serial.println(" V");
  
  delay(100);
}`}
            </pre>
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
                <span className="text-xl">⚠️</span> Wasted Current
              </h3>
              <p className="text-sm text-red-900 dark:text-red-200">
                If your resistors are too small (e.g., two 10Ω resistors), the voltage divider will draw a massive amount of current and overheat. Always use high-value resistors like 10kΩ.
              </p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl">
              <h3 className="font-bold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
                <span className="text-xl">🔌</span> Powering Devices
              </h3>
              <p className="text-sm text-amber-900 dark:text-amber-200">
                You CANNOT use a voltage divider to step down 12V to power a 5V motor. Voltage dividers are only for <strong>signals</strong> with high impedance. To power a device, use a Buck Converter.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
