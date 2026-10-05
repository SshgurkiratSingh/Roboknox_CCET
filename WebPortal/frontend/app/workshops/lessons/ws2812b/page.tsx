"use client";

import React from "react";
import Link from "next/link";
import { WS2812BVisualizer } from "./WS2812BVisualizer";
import { LessonQuiz } from "../LessonQuiz";

export default function WS2812BLesson() {
  const quizQuestions = [
    {
      id: "ws1",
      question: "Why do WS2812B LEDs require strict nanosecond timing instead of a simple clock wire?",
      options: [
        "To save money on manufacturing by reducing the number of pins and wires.",
        "Because nanoseconds make the colors brighter.",
        "To prevent the LEDs from overheating.",
        "They actually do have a clock wire, it's just hidden."
      ],
      correctIndex: 0,
      explanation: "WS2812B uses a 1-wire protocol (NZR) to save money and space. By combining the clock and data signals into one wire, the package only needs 4 pins instead of 6, making the strips cheaper and more flexible."
    },
    {
      id: "ws2",
      question: "If you want to light up the 3rd LED in a strip, how many bits of data must the microcontroller send?",
      options: [
        "24 bits (Just the color for the 3rd LED)",
        "48 bits",
        "72 bits (24 bits each for LEDs 1, 2, and 3)",
        "3 bits"
      ],
      correctIndex: 2,
      explanation: "Because it's a shift register, the microcontroller must send the data for the first LED, then the second, then the third. It takes 24 bits per LED, so 3 LEDs require 72 bits of continuous data."
    },
    {
      id: "ws3",
      question: "Why is it dangerous to power a long strip of 300 WS2812B LEDs directly from an Arduino's 5V pin?",
      options: [
        "The Arduino will send data too fast.",
        "The LEDs will draw up to 18 Amps, completely destroying the Arduino's voltage regulator.",
        "The 5V pin doesn't have enough data memory.",
        "It's not dangerous, the Arduino can handle it."
      ],
      correctIndex: 1,
      explanation: "Each WS2812B can draw up to 60mA at full white brightness. 300 LEDs * 60mA = 18,000mA (18 Amps). An Arduino can only supply about 500mA. The LEDs will try to pull 18A through the Arduino and permanently destroy it."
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
            Addressable LEDs (WS2812B)
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Master the shift-register protocol behind Neopixels. Learn how a single wire can control thousands of LEDs, the nanosecond timing requirements, and the engineering constraints of power injection.
          </p>
        </div>

        {/* Section 1: The Historical Problem */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The Nightmare of Multiplexing</h2>
          <p>
            Standard RGB LEDs have 4 legs (Red, Green, Blue, and a Common Ground/Power). To control just <em>one</em> of these LEDs, you need 3 PWM (Pulse Width Modulation) pins on your microcontroller. 
          </p>
          <p>
            If you want to control 10 LEDs, you need 30 PWM pins. An Arduino Uno only has 6. To solve this, engineers invented "Multiplexing" and "Charlieplexing"—rapidly flashing LEDs one at a time to trick the human eye. But this requires intense CPU usage and complex wiring matrices.
          </p>
          <p>
            <strong>The Solution:</strong> Put a tiny microchip inside every single LED.
          </p>
        </section>

        {/* Section 2: Hardware Breakdown */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>Under the Microscope: The 5050 Package</h2>
          <p>
            A "WS2812B" isn't actually an LED. It's an entire circuit board shrunk down into a 5mm x 5mm square (the "5050" package).
          </p>
          <p>
            If you look closely at one, you'll see a tiny black square inside the plastic. That is the <strong>WS2811 Integrated Circuit (IC)</strong>. Extremely thin gold bond-wires connect this brain to three microscopic LED dies: Red, Green, and Blue. The brain receives digital data, and then it generates the PWM signals internally to drive the three colors. The microcontroller (Arduino) doesn't drive the LEDs; it just talks to the brains.
          </p>
        </section>

        {/* Section 3: The Protocol Deep Dive */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none">
          <h2>The NZR Protocol & Nanosecond Timing</h2>
          <p>
            To save money on manufacturing, WS2812Bs use a <strong>1-wire protocol</strong>. There is no separate "clock" wire to tell the LED when to read the data. Instead, the clock and data are combined using a Non-Return-to-Zero (NZR) protocol.
          </p>
          <ul>
            <li><strong>Sending a "0":</strong> Hold the line HIGH for a very short time (400ns), then LOW for a long time (850ns).</li>
            <li><strong>Sending a "1":</strong> Hold the line HIGH for a long time (800ns), then LOW for a short time (450ns).</li>
          </ul>
          <div className="bg-red-500/10 border-l-4 border-red-500 p-6 rounded-r-xl my-8">
            <h3 className="text-red-600 dark:text-red-400 mt-0">Why delay() ruins addressable LEDs</h3>
            <p className="text-sm mt-2 mb-0 text-slate-600 dark:text-slate-400">
              Because the timing is measured in <strong>nanoseconds</strong> (billionths of a second), the microcontroller must disable all background tasks and interrupts while sending data. If your code uses `delay()` or heavy `Serial.print()` statements, the timing gets interrupted, and the LEDs will glitch or flash random colors.
            </p>
          </div>
        </section>

        {/* Section 4: Interactive Simulator */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Interactive Simulator: The Shift Register
          </h2>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            Addressable LEDs act like a "bucket brigade" (a shift register). The first LED takes the first 24 bits of data it sees. Any data that comes <em>after</em> that, it simply passes through its "Data Out" pin to the next LED. Send a few color packets below to see how data cascades down the strip.
          </p>
          
          <WS2812BVisualizer />
        </section>

        {/* Section 5: Engineering Constraints */}
        <section className="mb-16 prose prose-slate dark:prose-invert max-w-none mt-10">
          <h2>Real-World Engineering Constraints</h2>
          
          <h3>1. The 60mA Rule (Power Injection)</h3>
          <p>
            A single WS2812B draws roughly <strong>60mA</strong> when set to full white (Red, Green, and Blue all at 100%). This sounds small, but it scales aggressively.
          </p>
          <p>
            A typical 5-meter strip has 300 LEDs. <br/>
            <code>300 LEDs × 0.060 Amps = 18 Amps</code>.
          </p>
          <p>
            If you pull 18 Amps through a standard breadboard or Arduino, the plastic will melt and catch fire. For long strips, you MUST use a dedicated heavy-duty 5V power supply. Furthermore, copper traces on the LED strip have resistance. If you only power the strip from one end, the voltage will drop by the end of the strip, causing the LEDs to turn orange/red. You must inject 5V power every ~150 LEDs.
          </p>

          <h3>2. Logic Level Shifting</h3>
          <p>
            WS2812B strips run on 5V. According to the datasheet, a "HIGH" logic signal must be at least 0.7 × VDD. <br/>
            <code>0.7 × 5V = 3.5V minimum logic HIGH</code>.
          </p>
          <p>
            An ESP32 or Raspberry Pi only outputs 3.3V logic. 3.3V is less than the required 3.5V! While it <em>sometimes</em> works if the wire is short, it is heavily susceptible to electrical noise. You should always use a Logic Level Shifter (like a 74AHCT125) to step the 3.3V data signal up to a solid 5V.
          </p>
        </section>

        {/* Section 6: Code Walkthrough */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
            Code Implementation (FastLED)
          </h2>
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            Because the nanosecond timing is so complex, we use highly optimized assembly libraries like <strong>FastLED</strong> to handle the heavy lifting.
          </p>
          
          <div className="bg-[#0a0f1c] rounded-2xl p-6 border border-slate-800 mb-6">
            <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
{`#include <FastLED.h>

#define NUM_LEDS 30
#define DATA_PIN 6

// Create an array to hold the color data for each LED in RAM
CRGB leds[NUM_LEDS];

void setup() {
  // Tell FastLED what chipset we are using and what pin it's on
  FastLED.addLeds<WS2812B, DATA_PIN, GRB>(leds, NUM_LEDS);
  
  // Set a global brightness limit (0-255) to save power
  FastLED.setBrightness(50);
}

void loop() {
  // 1. Modify the data in RAM
  leds[0] = CRGB::Red;
  leds[1] = CRGB::Green;
  leds[2] = CRGB::Blue;
  
  // 2. Blast the RAM data out to the strip using the NZR protocol
  FastLED.show();
  
  delay(1000);
}`}
            </pre>
          </div>
        </section>

        {/* Section 7: Quiz */}
        <section className="mb-16">
          <LessonQuiz questions={quizQuestions} />
        </section>

      </div>
    </div>
  );
}
