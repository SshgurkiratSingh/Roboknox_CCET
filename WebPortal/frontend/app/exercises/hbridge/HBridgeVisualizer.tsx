"use client";

import React, { useState } from "react";
import { Zap, AlertTriangle } from "lucide-react";

export function HBridgeVisualizer() {
  const [s1, setS1] = useState(false); // Top Left
  const [s2, setS2] = useState(false); // Bottom Left
  const [s3, setS3] = useState(false); // Top Right
  const [s4, setS4] = useState(false); // Bottom Right

  // Determine state
  const isShortLeft = s1 && s2;
  const isShortRight = s3 && s4;
  const isShort = isShortLeft || isShortRight;
  
  const isForward = s1 && s4 && !s2 && !s3;
  const isReverse = s2 && s3 && !s1 && !s4;
  
  const isBrakeHigh = s1 && s3 && !s2 && !s4;
  const isBrakeLow = s2 && s4 && !s1 && !s3;
  const isBrake = isBrakeHigh || isBrakeLow;

  const getMotorState = () => {
    if (isShort) return { text: "SHORT CIRCUIT!", color: "text-red-500", bg: "bg-red-500", spin: "" };
    if (isForward) return { text: "FORWARD", color: "text-green-500", bg: "bg-green-500", spin: "animate-[spin_1s_linear_infinite]" };
    if (isReverse) return { text: "REVERSE", color: "text-blue-500", bg: "bg-blue-500", spin: "animate-[spin_1s_linear_infinite_reverse]" };
    if (isBrake) return { text: "BRAKE", color: "text-amber-500", bg: "bg-amber-500", spin: "" };
    return { text: "COAST (OFF)", color: "text-slate-400", bg: "bg-slate-300 dark:bg-slate-700", spin: "" };
  };

  const motor = getMotorState();

  const Switch = ({ checked, onChange, label, shorted }: { checked: boolean, onChange: () => void, label: string, shorted: boolean }) => (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-mono font-bold text-slate-500">{label}</span>
      <button 
        onClick={onChange}
        className={`w-12 h-20 rounded-full border-4 transition-all duration-300 relative ${
          checked 
            ? (shorted ? 'bg-red-500/20 border-red-500' : 'bg-green-500/20 border-green-500') 
            : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
        }`}
      >
        <div className={`absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full transition-all duration-300 ${
          checked 
            ? `top-1 ${shorted ? 'bg-red-500' : 'bg-green-500'}` 
            : 'top-[42px] bg-slate-300 dark:bg-slate-600'
        }`} />
      </button>
    </div>
  );

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all">
      <div className="flex flex-col gap-10">
        
        {/* Schematic Area */}
        <div className="relative p-8 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-200 dark:border-slate-800/50 flex flex-col items-center shadow-inner">
          
          {/* Power Rail */}
          <div className="w-64 h-2 bg-red-500 rounded-full mb-8 relative flex items-center justify-center shadow-[0_0_10px_rgba(239,68,68,0.5)]">
            <span className="absolute -top-6 text-xs font-bold text-red-500">+VCC (Power)</span>
            
            {/* Wires down */}
            <div className={`absolute top-2 left-8 w-1 h-12 ${s1 ? 'bg-red-500' : 'bg-red-500/30'}`}></div>
            <div className={`absolute top-2 right-8 w-1 h-12 ${s3 ? 'bg-red-500' : 'bg-red-500/30'}`}></div>
          </div>

          <div className="flex w-64 justify-between relative z-10">
            {/* Left Switches */}
            <div className="flex flex-col gap-16 relative">
              <Switch checked={s1} onChange={() => setS1(!s1)} label="S1 (High)" shorted={isShortLeft} />
              
              {/* Wire connecting S1 and S2 to motor */}
              <div className={`absolute top-1/2 left-6 w-16 h-1 -translate-y-1/2 ${
                isShortLeft ? 'bg-red-500' : (isForward ? 'bg-red-500' : (isReverse ? 'bg-blue-500' : (s1 ? 'bg-red-500' : (s2 ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'))))
              }`}></div>
              <div className={`absolute top-[4.5rem] left-[1.375rem] w-1 h-16 ${
                isShortLeft ? 'bg-red-500' : (isForward ? 'bg-red-500' : (isReverse ? 'bg-blue-500' : (s1 ? 'bg-red-500' : (s2 ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'))))
              }`}></div>
              
              <Switch checked={s2} onChange={() => setS2(!s2)} label="S2 (Low)" shorted={isShortLeft} />
            </div>

            {/* Motor (Center) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className={`h-24 w-24 rounded-full border-4 flex items-center justify-center shadow-lg transition-colors bg-slate-100 dark:bg-slate-900 ${
                isShort ? 'border-red-500 shadow-red-500/50 animate-pulse' : (
                  isForward ? 'border-green-500 shadow-green-500/30' : (
                    isReverse ? 'border-blue-500 shadow-blue-500/30' : 'border-slate-300 dark:border-slate-700'
                  )
                )
              }`}>
                <div className={`h-16 w-16 rounded-full border-2 border-dashed border-slate-400 dark:border-slate-600 flex items-center justify-center ${motor.spin}`}>
                  <div className="h-4 w-4 bg-slate-400 dark:bg-slate-500 rounded-full"></div>
                </div>
              </div>
              <span className={`mt-4 font-bold tracking-wider ${motor.color}`}>{motor.text}</span>
            </div>

            {/* Right Switches */}
            <div className="flex flex-col gap-16 relative">
              <Switch checked={s3} onChange={() => setS3(!s3)} label="S3 (High)" shorted={isShortRight} />
              
              {/* Wire connecting S3 and S4 to motor */}
              <div className={`absolute top-1/2 -left-16 w-16 h-1 -translate-y-1/2 ${
                isShortRight ? 'bg-red-500' : (isReverse ? 'bg-red-500' : (isForward ? 'bg-blue-500' : (s3 ? 'bg-red-500' : (s4 ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'))))
              }`}></div>
              <div className={`absolute top-[4.5rem] left-[1.375rem] w-1 h-16 ${
                isShortRight ? 'bg-red-500' : (isReverse ? 'bg-red-500' : (isForward ? 'bg-blue-500' : (s3 ? 'bg-red-500' : (s4 ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'))))
              }`}></div>
              
              <Switch checked={s4} onChange={() => setS4(!s4)} label="S4 (Low)" shorted={isShortRight} />
            </div>
          </div>

          {/* Ground Rail */}
          <div className="w-64 h-2 bg-blue-500 rounded-full mt-8 relative flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.5)]">
            <span className="absolute -bottom-6 text-xs font-bold text-blue-500">GND (Ground)</span>
            
            {/* Wires up */}
            <div className={`absolute bottom-2 left-8 w-1 h-12 ${s2 ? 'bg-blue-500' : 'bg-blue-500/30'}`}></div>
            <div className={`absolute bottom-2 right-8 w-1 h-12 ${s4 ? 'bg-blue-500' : 'bg-blue-500/30'}`}></div>
          </div>
          
        </div>

        {/* Info panel */}
        {isShort && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-600 dark:text-red-400">Short Circuit!</h4>
              <p className="text-sm text-red-500/80 mt-1">
                You have turned on both the High and Low switches on the same side of the H-Bridge. Power is flowing directly to ground, bypassing the motor. In real life, this would fry your motor driver!
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
