"use client";

import React, { useState } from "react";
import { Activity } from "lucide-react";

export function PWMVisualizer() {
  const [dutyCycle, setDutyCycle] = useState(50); // 0 to 100

  // Calculate widths for the oscilloscope wave
  const period = 100; // total width unit
  const highWidth = (dutyCycle / 100) * period;
  const lowWidth = period - highWidth;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        {/* Visualizers */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Oscilloscope */}
          <div className="bg-slate-950 p-6 rounded-2xl border-4 border-slate-800 shadow-inner relative overflow-hidden flex flex-col justify-center h-48">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="relative z-10 flex w-[200%] h-24 -ml-[50%] animate-[slide_2s_linear_infinite]">
              {/* Render multiple periods of the wave */}
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex h-full shrink-0" style={{ width: '100px' }}>
                  {dutyCycle > 0 && (
                    <div 
                      className="h-full border-t-4 border-l-4 border-green-500 shadow-[0_-5px_15px_rgba(34,197,94,0.3)]" 
                      style={{ width: `${highWidth}%` }}
                    />
                  )}
                  {dutyCycle < 100 && (
                    <div 
                      className="h-full border-b-4 border-l-4 border-green-500/40 translate-y-full" 
                      style={{ width: `${lowWidth}%`, marginLeft: dutyCycle === 0 ? 0 : '-4px' }}
                    />
                  )}
                </div>
              ))}
            </div>
            
            <div className="absolute top-2 right-4 text-green-500 font-mono text-xs font-bold">
              PWM OSCILLOSCOPE
            </div>
            <div className="absolute bottom-2 left-4 text-green-500/50 font-mono text-[10px]">
              0V
            </div>
            <div className="absolute top-2 left-4 text-green-500/50 font-mono text-[10px]">
              5V
            </div>
          </div>

          {/* Hardware Responses */}
          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50">
            
            {/* LED */}
            <div className="flex flex-col items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">LED Brightness</span>
              <div 
                className="h-16 w-16 rounded-full bg-red-500 transition-all duration-75"
                style={{ 
                  opacity: Math.max(0.05, dutyCycle / 100),
                  boxShadow: `0 0 ${dutyCycle / 2}px ${dutyCycle / 5}px rgba(239, 68, 68, ${dutyCycle / 100})`
                }}
              />
            </div>

            {/* Motor */}
            <div className="flex flex-col items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Motor Speed</span>
              <div className="h-16 w-16 rounded-full border-4 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden shadow-inner relative">
                <div 
                  className="w-14 h-1 bg-slate-400 dark:bg-slate-500 rounded-full"
                  style={{
                    animation: `spin ${100 / Math.max(1, dutyCycle)}s linear infinite`
                  }}
                />
              </div>
            </div>

          </div>

        </div>

        {/* Controls */}
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Duty Cycle: {dutyCycle}%</h3>
            <span className="text-xs font-mono font-medium px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-md">
              analogWrite(pin, {Math.round((dutyCycle / 100) * 255)})
            </span>
          </div>
          
          <input
            type="range"
            min="0"
            max="100"
            value={dutyCycle}
            onChange={(e) => setDutyCycle(parseInt(e.target.value))}
            className="w-full accent-green-500"
          />
          
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
            By switching the pin HIGH and LOW very rapidly, we can simulate an analog voltage. A 50% duty cycle means the pin is HIGH half the time, delivering an average of 2.5V to the component.
          </p>
        </div>

      </div>
      
      {/* Add a global style for the oscilloscope slide animation if it doesn't exist */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slide {
          from { transform: translateX(0); }
          to { transform: translateX(-100px); }
        }
      `}} />
    </div>
  );
}
