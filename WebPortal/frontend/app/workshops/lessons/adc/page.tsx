"use client";

import React from "react";
import Link from "next/link";
import { ADCVisualizer } from "./ADCVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function ADCLesson() {
  const quizQuestions = [
    {
      id: "adc1",
      question: "What is an ADC (Analog-to-Digital Converter)?",
      options: [
        "A chip that makes the Arduino run faster.",
        "A circuit that translates smooth real-world voltages into discrete integer numbers the computer can understand.",
        "A converter that turns AC wall power into DC power.",
        "A library for drawing graphs."
      ],
      correctIndex: 1,
      explanation: "Computers only understand numbers (0s and 1s). The real world is analog (infinite smooth values). An ADC takes a real voltage (like 2.75V) and 'quantizes' it into a number (like 562) so the code can process it."
    },
    {
      id: "adc2",
      question: "If an Arduino has a 10-bit ADC, how many distinct 'steps' or numbers can it output?",
      options: [
        "10 steps",
        "256 steps (0 to 255)",
        "1024 steps (0 to 1023)",
        "5 steps (0V to 5V)"
      ],
      correctIndex: 2,
      explanation: "10 bits means 2^10. 2 * 2 * 2 * 2 * 2 * 2 * 2 * 2 * 2 * 2 = 1024. Therefore, it maps the voltage to an integer between 0 and 1023."
    },
    {
      id: "adc3",
      question: "If the Arduino is powered by exactly 5.0V, what voltage does an analogRead value of '512' represent?",
      options: [
        "5.12V",
        "1.0V",
        "2.5V",
        "0.0V"
      ],
      correctIndex: 2,
      explanation: "Since 512 is exactly half of the maximum value (1024), it represents exactly half of the reference voltage. Half of 5V is 2.5V."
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
            Analog vs. Digital (ADC)
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            The real world is smooth and continuous. Computers are rigid and discrete. Learn how the ADC bridge translates the physical universe into numbers your code can actually read.
          </p>
        </div>

        {/* Section 1: Theory */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Translation Problem</h2>
          <p>
            Nature does not work in 1s and 0s. The temperature of your room doesn't instantly snap from 70° to 71°; it smoothly transitions through 70.1°, 70.253°, 70.999°. This infinite smoothness is what we call an <strong>Analog</strong> signal.
          </p>
          <p>
            Microcontrollers (like the Arduino CPU) have absolutely no concept of infinity. They are <strong>Digital</strong>—they only understand exact integer numbers. 
          </p>
          <p>
            To bridge this gap, microcontrollers have a dedicated piece of hardware called an <strong>ADC (Analog-to-Digital Converter)</strong>. It takes a smooth voltage on a pin and chops it up into discrete "steps" (quantization).
          </p>
        </section>

        {/* Section 2: Interactive Sandbox */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: The Quantizer
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Rotate the Potentiometer (knob) below. The physical knob produces an infinitely smooth Analog voltage. Watch how the ADC "quantizes" this smooth voltage into a blocky, integer Digital value (0 to 1023).
          </p>
          
          <ADCVisualizer />
        </section>

        {/* Section 3: Engineering Math */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>Resolution (The 10-Bit Limit)</h2>
          
          <p>
            A standard Arduino Uno has a <strong>10-bit ADC</strong>. In binary, 10 bits gives us exactly 1,024 unique values (2^10). 
          </p>
          <p>
            The ADC takes the 5V range and slices it into 1,024 tiny steps. <br/>
            <code>5 Volts / 1024 steps = 0.0048 Volts per step (4.8mV)</code>.
          </p>
          <p>
            This means the Arduino is physically incapable of detecting a voltage change smaller than 4.8mV. If the temperature sensor voltage changes from 2.000V to 2.002V, the `analogRead()` value will not change at all. It will just stay at 409. This loss of precision is called <strong>Quantization Error</strong>.
          </p>
          
          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl my-8">
            <h3 className="text-blue-600 dark:text-blue-400 mt-0">Modern Upgrades</h3>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              The ESP32 (a much newer chip) has a 12-bit ADC. 2^12 = 4,096 steps. This means an ESP32 is 4 times more sensitive to tiny voltage changes than an Arduino Uno!
            </p>
          </div>
        </section>

        {/* Section 4: Code Implementation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Arduino Code: analogRead()
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            We use the <code>analogRead(pin)</code> function to trigger the ADC. Since we know the ADC spits out a number from 0 to 1023, we can use simple math to convert that number back into a real-world Voltage.
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`const int potPin = A0; // Must be an Analog pin (A0-A5)

void setup() {
  Serial.begin(9600);
}

void loop() {
  // 1. Ask the hardware ADC to take a sample
  // This takes about 100 microseconds to complete
  int raw_digital_value = analogRead(potPin); 
  
  // 2. We now have a number between 0 and 1023.
  // Let's convert it back to a human-readable Voltage:
  // Voltage = (raw_value / maximum_steps) * reference_voltage
  float real_voltage = (raw_digital_value / 1023.0) * 5.0;
  
  // Print the results
  Serial.print("Raw ADC: ");
  Serial.print(raw_digital_value);
  Serial.print("  -->  Real Voltage: ");
  Serial.print(real_voltage);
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
