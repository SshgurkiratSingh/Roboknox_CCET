"use client";

import React, { useState } from "react";
import { Cpu } from "lucide-react";

type PinState = "HIGH" | "LOW" | "Z";

interface LedConfig {
  id: number;
  label: string;
  p1: PinState;
  p2: PinState;
  p3: PinState;
}

const leds: LedConfig[] = [
  { id: 1, label: "L1 (P1 → P2)", p1: "HIGH", p2: "LOW", p3: "Z" },
  { id: 2, label: "L2 (P2 → P1)", p1: "LOW", p2: "HIGH", p3: "Z" },
  { id: 3, label: "L3 (P2 → P3)", p1: "Z", p2: "HIGH", p3: "LOW" },
  { id: 4, label: "L4 (P3 → P2)", p1: "Z", p2: "LOW", p3: "HIGH" },
  { id: 5, label: "L5 (P1 → P3)", p1: "HIGH", p2: "Z", p3: "LOW" },
  { id: 6, label: "L6 (P3 → P1)", p1: "LOW", p2: "Z", p3: "HIGH" },
];

export function CharlieplexingVisualizer() {
  const [activeLed, setActiveLed] = useState<number | null>(null);

  const currentLed = leds.find((l) => l.id === activeLed);
  const p1State = currentLed ? currentLed.p1 : "Z";
  const p2State = currentLed ? currentLed.p2 : "Z";
  const p3State = currentLed ? currentLed.p3 : "Z";

  const getPinColor = (state: PinState) => {
    if (state === "HIGH") return "text-red-500 font-bold bg-red-500/10 border-red-500/30";
    if (state === "LOW") return "text-blue-500 font-bold bg-blue-500/10 border-blue-500/30";
    return "text-slate-500 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700";
  };

  const getPinDescription = (state: PinState) => {
    if (state === "HIGH") return "5V (Source)";
    if (state === "LOW") return "0V (Sink)";
    return "High-Z (Input/Disconnected)";
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all mt-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Visualizer */}
        <div className="flex-1 flex flex-col items-center bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-800/50">
          
          {/* Microcontroller Pins */}
          <div className="flex gap-4 mb-12 w-full justify-center">
            {[
              { label: "Pin 1", state: p1State },
              { label: "Pin 2", state: p2State },
              { label: "Pin 3", state: p3State },
            ].map((pin, i) => (
              <div key={i} className={`flex flex-col items-center px-4 py-2 rounded-xl border ${getPinColor(pin.state as PinState)} transition-all duration-300`}>
                <span className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-80">{pin.label}</span>
                <span className="text-lg">{pin.state}</span>
                <span className="text-[10px] opacity-70 mt-1">{getPinDescription(pin.state as PinState)}</span>
              </div>
            ))}
          </div>

          {/* LED Array */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {leds.map((led) => {
              const isOn = activeLed === led.id;
              return (
                <div 
                  key={led.id}
                  onClick={() => setActiveLed(isOn ? null : led.id)}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div className={`h-12 w-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isOn 
                      ? "bg-amber-400 border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.6)] scale-110" 
                      : "bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 opacity-60 group-hover:opacity-100"
                  }`}>
                    {/* Inner filament detail */}
                    <div className={`h-4 w-4 rounded-full ${isOn ? "bg-amber-200" : "bg-slate-300 dark:bg-slate-700"}`}></div>
                  </div>
                  <span className={`text-xs font-mono font-medium px-2 py-1 rounded-md transition-colors ${
                    isOn ? "bg-amber-400/20 text-amber-600 dark:text-amber-400" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}>
                    {led.label}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Explainer */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Charlieplexing Tri-State Logic</h3>
          </div>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Standard multiplexing requires a pin for every row and column. Charlieplexing takes advantage of the <strong>High-Z (High Impedance)</strong> state of microcontroller pins to act as if they are completely disconnected from the circuit.
          </p>
          
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/50">
            <p>
              With just 3 pins, we can control <code className="text-pink-500">n * (n - 1) = 3 * 2 = 6</code> LEDs.
            </p>
            <p>
              <strong>Try it out:</strong> Click on an LED. Notice how two pins are set to <code>HIGH</code> (5V) and <code>LOW</code> (GND) to complete the circuit, while the third pin is set to <code>Z</code> (Input mode) so current cannot flow through it!
            </p>
            {activeLed ? (
              <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                <span className="text-purple-600 dark:text-purple-400 font-semibold">Current State:</span> Lighting <strong>{currentLed?.label}</strong> requires current to flow from Pin {currentLed?.p1 === 'HIGH' ? '1' : currentLed?.p2 === 'HIGH' ? '2' : '3'} to Pin {currentLed?.p1 === 'LOW' ? '1' : currentLed?.p2 === 'LOW' ? '2' : '3'}. The remaining pin is placed in High-Z to prevent lighting unwanted LEDs.
              </div>
            ) : (
              <div className="mt-4 p-3 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl text-center font-medium">
                Click an LED to visualize the pin states.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
