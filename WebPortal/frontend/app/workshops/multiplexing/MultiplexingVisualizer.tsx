"use client";

import React, { useState, useEffect } from "react";
import { Settings2, Play, Pause } from "lucide-react";

export function MultiplexingVisualizer() {
  const [grid, setGrid] = useState<boolean[][]>([
    [true, false, true],
    [false, true, false],
    [true, false, true],
  ]);
  const [activeRow, setActiveRow] = useState(0);
  const [speed, setSpeed] = useState(500); // ms per row
  const [isPlaying, setIsPlaying] = useState(true);

  // Cycle through rows
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveRow((r) => (r + 1) % 3);
    }, speed);
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const toggleLed = (r: number, c: number) => {
    const newGrid = [...grid];
    newGrid[r] = [...newGrid[r]];
    newGrid[r][c] = !newGrid[r][c];
    setGrid(newGrid);
  };

  const getSpeedLabel = (val: number) => {
    if (val > 300) return "Slow (Step-by-step)";
    if (val > 50) return "Medium (Flicker)";
    return "Fast (Persistence of Vision)";
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Controls */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
              <Settings2 className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Matrix Scanner</h3>
          </div>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Multiplexing involves turning on one row (or column) at a time very quickly. Click the LEDs in the grid to turn them on or off. Adjust the scan speed to see how <strong>Persistence of Vision</strong> blends the flashing rows into a solid image.
          </p>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Scan Speed: {1000/speed < 2 ? (1000/speed).toFixed(1) : Math.round(1000/speed)} Hz</label>
                <span className="text-xs font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-slate-500 dark:text-slate-400">
                  {getSpeedLabel(speed)}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={1010 - speed} // Invert so right is faster
                onChange={(e) => setSpeed(1010 - parseInt(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              {isPlaying ? <><Pause className="h-4 w-4" /> Pause Scanner</> : <><Play className="h-4 w-4" /> Resume Scanner</>}
            </button>
          </div>
        </div>

        {/* Visualizer */}
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-800/50">
          
          {/* Schematic representation */}
          <div className="relative">
            {/* Column Headers (Pins) */}
            <div className="flex gap-4 mb-4 pl-12">
              {[0, 1, 2].map(c => {
                // A column is LOW (sinking current) if the active row needs this column ON
                const isSinking = grid[activeRow][c];
                return (
                  <div key={`col-${c}`} className="flex flex-col items-center w-12">
                    <div className={`text-[10px] font-mono mb-1 ${isSinking && isPlaying ? 'text-blue-500 font-bold' : 'text-slate-400'}`}>
                      {isPlaying ? (isSinking ? 'LOW' : 'HIGH') : 'IDLE'}
                    </div>
                    <div className={`w-1 h-8 ${isSinking && isPlaying ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-4">
              {[0, 1, 2].map((r) => (
                <div key={`row-${r}`} className="flex items-center gap-4">
                  {/* Row Header (Pin) */}
                  <div className="flex items-center w-12">
                    <div className={`text-[10px] font-mono mr-2 ${activeRow === r && isPlaying ? 'text-red-500 font-bold' : 'text-slate-400'}`}>
                      {isPlaying ? (activeRow === r ? 'HIGH' : 'LOW') : 'IDLE'}
                    </div>
                    <div className={`h-1 w-8 ${activeRow === r && isPlaying ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                  </div>
                  
                  {/* LEDs */}
                  <div className="flex gap-4">
                    {[0, 1, 2].map((c) => {
                      const isTargetOn = grid[r][c];
                      const isActuallyLit = isPlaying && activeRow === r && isTargetOn;
                      // When scanning very fast, we fake the persistence of vision by keeping target LEDs partially/fully lit
                      const isFastMode = isPlaying && speed < 50;
                      
                      let ledClasses = "h-12 w-12 rounded-full border-2 cursor-pointer transition-all duration-75 ";
                      
                      if (isFastMode) {
                        // Fast mode: show intended state with slight flicker effect
                        if (isTargetOn) {
                          ledClasses += "bg-red-500 border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.8)]";
                        } else {
                          ledClasses += "bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 opacity-50";
                        }
                      } else {
                        // Slow mode: accurately represent the scanning
                        if (isActuallyLit) {
                          ledClasses += "bg-red-500 border-red-400 shadow-[0_0_20px_rgba(239,68,68,1)] scale-110";
                        } else if (isTargetOn) {
                          // Wanted to be on, but row is off right now
                          ledClasses += "bg-red-950/30 border-red-900/50";
                        } else {
                          // Off entirely
                          ledClasses += "bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 opacity-50";
                        }
                      }

                      return (
                        <div
                          key={`led-${r}-${c}`}
                          onClick={() => toggleLed(r, c)}
                          className={ledClasses}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
