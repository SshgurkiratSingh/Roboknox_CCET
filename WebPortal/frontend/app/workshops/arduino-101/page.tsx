import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CodeBlock, OhmsLawPlayground, LedResistorCalculator, ResistorDecoder } from "./WorkshopTools";



export default function Arduino101Page() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300">
      <div className="mx-auto max-w-5xl px-6 py-14 flex flex-col gap-16">
        
        {/* ── Header ── */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition">
              ← Back to workshops
            </Link>
            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Beginner
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Intro to RoboKnox & <span className="text-cyan-400">Arduino Basics</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Welcome to RoboKnox! In this first workshop, you&apos;ll get hands-on with electronics, microcontrollers, and coding. We&apos;ll cover everything from Ohm&apos;s Law and basic breadboarding to programming your first Arduino sketches with sensors and actuators.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {["Arduino Uno", "Breadboarding", "Ohm's Law", "C++ Basics", "2 hours"].map((t) => (
              <span key={t} className="rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-slate-600 dark:text-slate-400">{t}</span>
            ))}
          </div>
        </header>

        {/* ── Hardware Overview ── */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">The Brains: Arduino Uno</h2>
            <p className="leading-relaxed">
              The Arduino Uno is a microcontroller board based on the ATmega328P. It has 14 digital input/output pins, 6 analog inputs, a 16 MHz quartz crystal, a USB connection, and a power jack. It&apos;s the perfect board to start learning electronics and coding.
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 mt-2">
              <li><strong>Digital Pins (0-13):</strong> Can be HIGH (5V) or LOW (0V). Pins with a tilde (~) support PWM (simulated analog output).</li>
              <li><strong>Analog Pins (A0-A5):</strong> Can read voltages between 0V and 5V, converting them to numbers between 0 and 1023.</li>
              <li><strong>Power:</strong> Provides 5V and 3.3V to power your sensors and components.</li>
            </ul>
          </div>
          <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Image 
              src="/workshops/arduino-101/arduino_0.jpg" 
              alt="Arduino Uno R3" 
              fill
              className="object-contain"
            />
          </div>
        </section>

        {/* ── Breadboarding ── */}
        <section className="grid md:grid-cols-2 gap-8 items-center md:flex-row-reverse">
          <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 order-last md:order-first">
            <Image 
              src="/workshops/arduino-101/breadboard_0.jpg" 
              alt="Breadboard with LEDs" 
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">The Canvas: Breadboards</h2>
            <p className="leading-relaxed">
              Breadboards allow you to prototype circuits quickly without any soldering. Inside the breadboard, there are metal clips connecting the holes in specific patterns.
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 mt-2">
              <li><strong>Power Rails (Red/Blue lines):</strong> These run horizontally along the top and bottom. They are used to distribute power (5V) and Ground (GND) across the board.</li>
              <li><strong>Terminal Strips:</strong> The holes in the middle are connected vertically in groups of five. Components plugged into the same vertical column are electrically connected.</li>
              <li><strong>The Trench:</strong> The gap down the middle splits the board in half, perfect for placing microchips (ICs) across it.</li>
            </ul>
          </div>
        </section>

        {/* ── Interactive: Ohm's Law ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Understanding Ohm&apos;s Law</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl">
            Ohm&apos;s Law is the most fundamental rule in electronics. It defines the relationship between Voltage (V), Current (I), and Resistance (R). Too much current will burn out your components! Play with the sliders below to see how voltage and resistance affect the current flowing through an LED.
          </p>
          <OhmsLawPlayground />
        </section>

        {/* ── Interactive: Resistors & LEDs ── */}
        <section className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">LED Resistor Calculator</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                LEDs need a resistor to limit the current, otherwise they draw too much power and burn out. Calculate the exact resistor you need:
              </p>
            </div>
            <LedResistorCalculator />
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Resistor Color Decoder</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Resistors use colored bands to indicate their value. Use this tool to decode the resistor you have in your kit:
              </p>
            </div>
            <ResistorDecoder />
          </div>
        </section>

        {/* ── Your First Code: Blink ── */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Hello World: Blinking an LED</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Every Arduino program (called a &quot;sketch&quot;) has two main functions: <code>setup()</code> which runs once when the board powers on, and <code>loop()</code> which runs over and over forever. Let&apos;s make the built-in LED blink!
          </p>
          <CodeBlock 
            filename="Blink.ino"
            code={`// Pin 13 has an LED connected on most Arduino boards.
int ledPin = 13;

// the setup function runs once when you press reset or power the board
void setup() {
  // initialize digital pin 13 as an output.
  pinMode(ledPin, OUTPUT);
}

// the loop function runs over and over again forever
void loop() {
  digitalWrite(ledPin, HIGH);   // turn the LED on (HIGH is the voltage level)
  delay(1000);                  // wait for a second
  digitalWrite(ledPin, LOW);    // turn the LED off by making the voltage LOW
  delay(1000);                  // wait for a second
}`}
          />
        </section>

        {/* ── Sensors: Ultrasonic ── */}
        <section className="grid md:grid-cols-[1fr_2fr] gap-8 items-start">
          <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Image 
              src="/workshops/arduino-101/ultrasonic_0.jpg" 
              alt="HC-SR04 Ultrasonic Sensor" 
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Sensing the World: Ultrasonic</h2>
            <p className="leading-relaxed">
              The HC-SR04 Ultrasonic sensor works like a bat&apos;s echolocation. It sends out a high-frequency sound pulse (Trigger) and measures how long it takes for the echo to bounce back (Echo).
            </p>
            <CodeBlock 
              filename="Ultrasonic.ino"
              code={`const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600); // Start serial communication
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  // Send a 10us pulse
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  // Measure the echo duration
  long duration = pulseIn(echoPin, HIGH);
  // Calculate distance in cm (Speed of sound = 343m/s)
  long distance = duration * 0.034 / 2;

  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");
  delay(100);
}`}
            />
          </div>
        </section>


      </div>
    </div>
  );
}
