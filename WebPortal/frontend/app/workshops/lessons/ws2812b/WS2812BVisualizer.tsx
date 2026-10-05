"use client";

import React, { useState } from "react";
import { Terminal, Send, RotateCcw } from "lucide-react";

export function WS2812BVisualizer() {
  const [leds, setLeds] = useState<string[]>(Array(8).fill("bg-slate-200 dark:bg-slate-800"));
  const [isSending, setIsSending] = useState(false);

  const sendColor = (colorClass: string) => {
    if (isSending) return;
    setIsSending(true);
    
    // Shift all LEDs to the right
    const newLeds = [colorClass, ...leds.slice(0, 7)];
    
    // We could animate this smoothly, but for a simple visualizer, instantaneous shift represents the latch
    setLeds(newLeds);
    
    setTimeout(() => {
      setIsSending(false);
    }, 300);
  };

  const reset = () => {
    setLeds(Array(8).fill("bg-slate-200 dark:bg-slate-800"));
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        {/* LED Strip */}
        <div className="relative p-8 bg-slate-950 rounded-2xl border-4 border-slate-800 flex items-center gap-2 overflow-hidden shadow-2xl">
          {/* Data Line visual */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-green-500/30 -translate-y-1/2 z-0"></div>
          
          <div className="z-10 flex items-center font-mono text-xs text-green-500 mr-4 font-bold">
            DATA IN &rarr;
          </div>

          {leds.map((color, i) => (
            <div key={i} className="flex flex-col items-center z-10 gap-2">
              <div className={`h-12 w-12 rounded-sm border-2 border-slate-700 transition-colors duration-300 ${color} ${color !== 'bg-slate-200 dark:bg-slate-800' ? 'shadow-[0_0_20px_var(--tw-shadow-color)] shadow-current' : ''}`}>
                <div className="w-full h-full rounded-sm opacity-50 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                </div>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">LED {i}</span>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Send 24-bit Color Packet</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              WS2812B LEDs act like a shift register. The first LED consumes the first 24 bits of data it receives and passes the rest down the line. 
            </p>
          </div>
          
          <div className="flex items-center gap-3 shrink-0">
            <button onClick={() => sendColor("bg-red-500 text-red-500")} className="h-10 w-10 rounded-full bg-red-500 hover:scale-110 transition-transform shadow-lg shadow-red-500/40"></button>
            <button onClick={() => sendColor("bg-green-500 text-green-500")} className="h-10 w-10 rounded-full bg-green-500 hover:scale-110 transition-transform shadow-lg shadow-green-500/40"></button>
            <button onClick={() => sendColor("bg-blue-500 text-blue-500")} className="h-10 w-10 rounded-full bg-blue-500 hover:scale-110 transition-transform shadow-lg shadow-blue-500/40"></button>
            <button onClick={() => sendColor("bg-purple-500 text-purple-500")} className="h-10 w-10 rounded-full bg-purple-500 hover:scale-110 transition-transform shadow-lg shadow-purple-500/40"></button>
            <div className="w-px h-8 bg-slate-300 dark:bg-slate-700 mx-2"></div>
            <button onClick={reset} className="flex items-center justify-center h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
