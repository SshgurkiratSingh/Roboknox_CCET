"use client";

import React, { useState, useEffect } from "react";
import { Activity } from "lucide-react";

export function FloatingPinsVisualizer() {
  const [resistorState, setResistorState] = useState<"none" | "pullup" | "pulldown">("none");
  const [buttonPressed, setButtonPressed] = useState(false);
  const [voltageData, setVoltageData] = useState<number[]>(Array(50).fill(2.5));

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setVoltageData((prev) => {
        const newData = [...prev.slice(1)];
        
        let newVoltage = 0;
        
        if (buttonPressed) {
          // If button is pressed, it connects directly to ground (0V) or 5V depending on wiring
          // In a standard pull-up circuit, button connects to GND
          // In a standard pull-down circuit, button connects to 5V
          if (resistorState === "pulldown") {
            newVoltage = 5.0; // Button to 5V
          } else {
            newVoltage = 0.0; // Button to GND (common for both pullup and floating-to-GND)
          }
        } else {
          // Button not pressed
          if (resistorState === "pullup") {
            newVoltage = 5.0;
          } else if (resistorState === "pulldown") {
            newVoltage = 0.0;
          } else {
            // FLOATING - random noise between 1V and 4V
            // Add some sine wave interference from AC mains (50/60Hz hum)
            const time = Date.now() / 1000;
            const hum = Math.sin(time * 60) * 1.5; 
            const noise = (Math.random() - 0.5) * 1.0;
            newVoltage = 2.5 + hum + noise;
            
            // Clamp
            newVoltage = Math.max(0, Math.min(5, newVoltage));
          }
        }
        
        newData.push(newVoltage);
        return newData;
      });
    }, 50);
    
    return () => clearInterval(interval);
  }, [resistorState, buttonPressed]);

  const currentVoltage = voltageData[voltageData.length - 1];
  const digitalRead = currentVoltage > 2.5 ? "HIGH (1)" : "LOW (0)";
  const isFloating = resistorState === "none" && !buttonPressed;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Schematic Side */}
          <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-950/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 relative">
            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs mb-8">Circuit Wiring</h3>
            
            <div className="relative w-full max-w-[200px] h-64 flex flex-col items-center justify-between">
              
              {/* VCC / 5V */}
              <div className="text-red-500 font-bold mb-2 text-sm">+5V</div>
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              
              {/* Top Resistor (Pull-up) */}
              <div className="flex flex-col items-center h-16 w-full relative">
                <div className={`w-1 h-full transition-colors ${resistorState === "pullup" ? 'bg-red-500' : 'bg-slate-300 dark:bg-slate-700 border-dashed border-2'}`}></div>
                {resistorState === "pullup" && (
                  <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-red-500/20 border-2 border-red-500"></div>
                )}
                {resistorState === "none" && (
                  <div className="absolute top-1/2 -translate-y-1/2 bg-slate-200 dark:bg-slate-800 p-1 text-[10px] text-slate-500 whitespace-nowrap -ml-20">No wire</div>
                )}
              </div>
              
              {/* Microcontroller Pin Node */}
              <div className="w-4 h-4 rounded-full bg-blue-500 relative z-10 shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                <div className="absolute top-1/2 left-4 w-16 h-1 bg-blue-500 -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-20 bg-blue-500 text-white text-xs font-bold py-1 px-2 rounded -translate-y-1/2 whitespace-nowrap">
                  Pin 2 Read
                </div>
              </div>
              
              {/* Bottom Path (Button or Pull-down) */}
              <div className="flex justify-center w-full relative h-16">
                
                {/* Button Path (Left) */}
                <div className="absolute left-1/3 flex flex-col items-center h-full">
                  <div className={`w-1 h-4 ${buttonPressed ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                  
                  {/* Button Switch */}
                  <div className="w-8 h-8 relative my-1">
                    <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-slate-400"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-slate-400"></div>
                    <div className={`absolute top-0 left-1 w-6 h-1 bg-slate-600 dark:bg-slate-300 transition-transform origin-left ${buttonPressed ? 'rotate-0' : '-rotate-12 -translate-y-1'}`}></div>
                  </div>
                  
                  <div className={`w-1 h-4 ${buttonPressed ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                </div>

                {/* Pull-down Resistor Path (Right) */}
                <div className="absolute right-1/3 flex flex-col items-center h-full">
                  <div className={`w-1 h-full transition-colors ${resistorState === "pulldown" ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700 border-dashed border-2'}`}></div>
                  {resistorState === "pulldown" && (
                    <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-blue-500/20 border-2 border-blue-500"></div>
                  )}
                </div>

              </div>
              
              {/* GND */}
              <div className="w-2 h-2 rounded-full bg-slate-800 dark:bg-slate-200 mt-2"></div>
              <div className="text-slate-800 dark:text-slate-200 font-bold mt-1 text-sm">GND (0V)</div>
              
            </div>
            
            <button 
              onMouseDown={() => setButtonPressed(true)}
              onMouseUp={() => setButtonPressed(false)}
              onMouseLeave={() => setButtonPressed(false)}
              onTouchStart={(e) => { e.preventDefault(); setButtonPressed(true); }}
              onTouchEnd={(e) => { e.preventDefault(); setButtonPressed(false); }}
              className={`mt-8 w-full py-4 rounded-xl font-bold text-lg transition-all active:scale-95 ${buttonPressed ? 'bg-blue-500 text-white shadow-inner' : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 shadow-lg'}`}
            >
              {buttonPressed ? 'PUSHED' : 'PRESS BUTTON'}
            </button>
          </div>

          {/* Graph Side */}
          <div className="flex flex-col bg-slate-950 p-6 rounded-2xl border-4 border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="font-bold text-green-500 uppercase tracking-widest text-xs font-mono">Pin 2 Voltage Log</h3>
              <div className="text-green-400 font-mono text-sm">
                digitalRead(2) = <span className={`font-bold ${isFloating ? 'text-red-500 animate-pulse' : 'text-white'}`}>{digitalRead}</span>
              </div>
            </div>
            
            <div className="flex-1 relative border-l-2 border-b-2 border-slate-700">
              {/* Grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '10% 20%' }}></div>
              
              {/* Labels */}
              <div className="absolute top-0 -left-6 text-[10px] text-slate-500 font-mono">5V</div>
              <div className="absolute bottom-0 -left-6 text-[10px] text-slate-500 font-mono">0V</div>
              
              {/* Threshold Line (2.5V logic threshold) */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-red-500/50 border-t border-dashed border-red-500/50"></div>
              
              {/* Graph Path */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <polyline 
                  fill="none" 
                  stroke={isFloating ? "#ef4444" : "#22c55e"} 
                  strokeWidth="2" 
                  points={voltageData.map((v, i) => `${(i / 49) * 100},${100 - (v / 5) * 100}`).join(" ")}
                />
              </svg>
            </div>
            
            {isFloating && (
              <div className="mt-4 text-xs text-red-400 font-mono bg-red-950/50 p-2 rounded">
                WARNING: Pin is FLOATING. Random electromagnetic noise is causing phantom button presses!
              </div>
            )}
          </div>
          
        </div>

        {/* Controls */}
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Select Circuit Wiring</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <button 
              onClick={() => setResistorState("none")}
              className={`p-4 rounded-xl border-2 text-center transition-all ${resistorState === "none" ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <div className="font-bold mb-1">No Resistor</div>
              <div className="text-xs opacity-80">(Floating)</div>
            </button>
            <button 
              onClick={() => setResistorState("pullup")}
              className={`p-4 rounded-xl border-2 text-center transition-all ${resistorState === "pullup" ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <div className="font-bold mb-1">Pull-Up</div>
              <div className="text-xs opacity-80">(Defaults HIGH)</div>
            </button>
            <button 
              onClick={() => setResistorState("pulldown")}
              className={`p-4 rounded-xl border-2 text-center transition-all ${resistorState === "pulldown" ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <div className="font-bold mb-1">Pull-Down</div>
              <div className="text-xs opacity-80">(Defaults LOW)</div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
