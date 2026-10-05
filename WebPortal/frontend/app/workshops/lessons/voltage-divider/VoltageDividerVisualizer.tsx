"use client";

import React, { useState } from "react";

export function VoltageDividerVisualizer() {
  const [vIn, setVIn] = useState(5.0);
  const [r1, setR1] = useState(10000); // 10k
  const [r2, setR2] = useState(10000); // 10k

  // Formula: Vout = Vin * (R2 / (R1 + R2))
  const vOut = vIn * (r2 / (r1 + r2));
  
  // To draw the visual scale
  const vOutPercentage = (vOut / vIn) * 100;

  const formatResistor = (val: number) => {
    if (val >= 1000) return `${(val / 1000).toFixed(1)}kΩ`;
    return `${val}Ω`;
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Schematic Side */}
          <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-950/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 relative">
            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs mb-8">Voltage Divider Circuit</h3>
            
            <div className="relative w-full max-w-[250px] h-80 flex flex-col items-center">
              
              {/* Vin */}
              <div className="text-red-500 font-bold text-sm mb-2">Vin ({vIn}V)</div>
              <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
              
              {/* Wire down */}
              <div className="w-1 h-8 bg-slate-300 dark:bg-slate-700"></div>
              
              {/* R1 */}
              <div className="w-8 h-16 bg-[#e7cfa0] border-2 border-[#7c3f1d] rounded flex items-center justify-center relative shadow-sm">
                <span className="absolute -left-16 font-bold text-slate-700 dark:text-slate-300">R1</span>
                <div className="flex flex-col gap-1 w-full px-1">
                  <div className="h-1 w-full bg-[#dc2626]"></div>
                  <div className="h-1 w-full bg-[#7c3aed]"></div>
                  <div className="h-1 w-full bg-[#111827]"></div>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">{formatResistor(r1)}</div>
              
              {/* Wire down */}
              <div className="w-1 h-8 bg-slate-300 dark:bg-slate-700"></div>
              
              {/* Vout Node */}
              <div className="w-3 h-3 rounded-full bg-purple-500 relative z-10 shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                <div className="absolute top-1/2 left-3 w-20 h-1 bg-purple-500 -translate-y-1/2"></div>
                
                {/* Voltmeter / ADC */}
                <div className="absolute top-1/2 left-24 bg-slate-900 border-2 border-slate-700 rounded-xl p-3 shadow-xl -translate-y-1/2 w-32 flex flex-col items-center">
                  <span className="text-[10px] text-slate-400 font-bold mb-1">Vout (Analog Pin)</span>
                  <div className="font-mono font-bold text-purple-400 text-xl">{vOut.toFixed(2)}V</div>
                </div>
              </div>
              
              {/* Wire down */}
              <div className="w-1 h-8 bg-slate-300 dark:bg-slate-700 mt-1"></div>
              
              {/* R2 */}
              <div className="w-8 h-16 bg-[#e7cfa0] border-2 border-[#7c3f1d] rounded flex items-center justify-center relative shadow-sm">
                <span className="absolute -left-16 font-bold text-slate-700 dark:text-slate-300">R2</span>
                <div className="flex flex-col gap-1 w-full px-1">
                  <div className="h-1 w-full bg-[#f97316]"></div>
                  <div className="h-1 w-full bg-[#facc15]"></div>
                  <div className="h-1 w-full bg-[#111827]"></div>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">{formatResistor(r2)}</div>
              
              {/* Wire down */}
              <div className="w-1 h-8 bg-slate-300 dark:bg-slate-700"></div>
              
              {/* GND */}
              <div className="w-4 h-4 rounded-full bg-slate-800 dark:bg-slate-200 mb-2"></div>
              <div className="text-slate-800 dark:text-slate-200 font-bold text-sm">GND (0V)</div>
              
            </div>
          </div>

          {/* Controls Side */}
          <div className="flex flex-col gap-6">
            
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between text-sm mb-4">
                <span className="font-bold text-slate-700 dark:text-slate-300">Input Voltage (Vin)</span>
                <span className="font-mono text-red-500 font-bold">{vIn.toFixed(1)}V</span>
              </div>
              <input
                type="range"
                min="3.3"
                max="12"
                step="0.1"
                value={vIn}
                onChange={(e) => setVIn(parseFloat(e.target.value))}
                className="w-full accent-red-500"
              />
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between text-sm mb-4">
                <span className="font-bold text-slate-700 dark:text-slate-300">Resistor 1 (R1)</span>
                <span className="font-mono text-blue-500 font-bold">{formatResistor(r1)}</span>
              </div>
              <input
                type="range"
                min="100"
                max="100000"
                step="100"
                value={r1}
                onChange={(e) => setR1(parseInt(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between text-sm mb-4">
                <span className="font-bold text-slate-700 dark:text-slate-300">Resistor 2 (R2)</span>
                <span className="font-mono text-green-500 font-bold">{formatResistor(r2)}</span>
              </div>
              <input
                type="range"
                min="100"
                max="100000"
                step="100"
                value={r2}
                onChange={(e) => setR2(parseInt(e.target.value))}
                className="w-full accent-green-500"
              />
            </div>
            
            {/* Live Formula Display */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 mt-2">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Math Breakdown</div>
              <div className="font-mono text-sm text-slate-300 flex flex-col gap-2">
                <div>Vout = Vin × [ R2 / (R1 + R2) ]</div>
                <div className="text-purple-400">
                  Vout = {vIn.toFixed(1)} × [ {r2} / ({r1} + {r2}) ]
                </div>
                <div className="font-bold text-purple-300 text-lg mt-2">
                  Vout = {vOut.toFixed(2)}V
                </div>
              </div>
            </div>

          </div>
          
        </div>
      </div>
    </div>
  );
}
