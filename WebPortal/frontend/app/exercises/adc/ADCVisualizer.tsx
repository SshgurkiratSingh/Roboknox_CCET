"use client";

import React, { useState } from "react";

export function ADCVisualizer() {
  const [voltage, setVoltage] = useState(2.5); // 0 to 5V

  const adcValue = Math.round((voltage / 5.0) * 1023); // 10-bit ADC
  
  // Calculate binary representation
  const binaryValue = adcValue.toString(2).padStart(10, '0');

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        {/* Visualizer Area */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Analog Side */}
          <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 relative overflow-hidden">
            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs mb-8">Analog Input</h3>
            
            <div className="text-5xl font-extrabold text-blue-500 mb-2 font-mono">
              {voltage.toFixed(2)}<span className="text-3xl text-blue-400">V</span>
            </div>
            
            <p className="text-xs text-slate-400 font-mono mb-8">Continuous, infinite resolution</p>
            
            {/* Liquid/Smooth representation */}
            <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded-xl relative overflow-hidden border border-slate-300 dark:border-slate-700">
              <div 
                className="absolute bottom-0 left-0 right-0 bg-blue-500/80 transition-all duration-300 shadow-[0_-5px_15px_rgba(59,130,246,0.5)]" 
                style={{ height: `${(voltage / 5) * 100}%` }}
              >
                {/* Wave effect at top */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-blue-400/50 -translate-y-1"></div>
              </div>
            </div>
          </div>

          {/* Digital Side */}
          <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 relative overflow-hidden">
            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs mb-8">Digital Output (10-bit ADC)</h3>
            
            <div className="text-5xl font-extrabold text-purple-500 mb-2 font-mono">
              {adcValue}
            </div>
            
            <p className="text-xs text-slate-400 font-mono mb-8 tracking-widest">{binaryValue}</p>
            
            {/* Stepped/Blocky representation */}
            <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded-xl relative overflow-hidden border border-slate-300 dark:border-slate-700 flex flex-col justify-end">
              {/* Draw 10 steps */}
              {[...Array(10)].map((_, i) => {
                const threshold = (i + 1) * 102.3;
                const isOn = adcValue >= threshold;
                return (
                  <div 
                    key={i} 
                    className={`h-[10%] w-full transition-colors duration-100 border-t border-black/10 dark:border-white/5 ${isOn ? 'bg-purple-500' : 'bg-transparent'}`}
                  ></div>
                );
              }).reverse()}
            </div>
          </div>
          
        </div>

        {/* Controls */}
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Potentiometer (Knob)</h3>
            <span className="text-xs font-mono font-medium px-2 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-md">
              analogRead(pin)
            </span>
          </div>
          
          <input
            type="range"
            min="0"
            max="5"
            step="0.01"
            value={voltage}
            onChange={(e) => setVoltage(parseFloat(e.target.value))}
            className="w-full accent-blue-500"
          />
          
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            A microcontroller cannot understand a continuous 2.3456V signal. An <strong>Analog-to-Digital Converter (ADC)</strong> maps the 0-5V range into discrete digital "steps". A 10-bit ADC has <code>2^10 = 1024</code> steps (0 to 1023). Every time the voltage goes up by ~0.0048V, the digital number increases by 1.
          </p>
        </div>

      </div>
    </div>
  );
}
