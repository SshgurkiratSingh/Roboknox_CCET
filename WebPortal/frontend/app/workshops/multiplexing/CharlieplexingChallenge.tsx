"use client";

import React, { useState } from "react";
import { HelpCircle, CheckCircle2, XCircle } from "lucide-react";

type PinState = "HIGH" | "LOW" | "Z" | "?";

interface Challenge {
  id: number;
  question: string;
  targetP1: "HIGH" | "LOW" | "Z";
  targetP2: "HIGH" | "LOW" | "Z";
  targetP3: "HIGH" | "LOW" | "Z";
  explanation: string;
}

const challenges: Challenge[] = [
  {
    id: 1,
    question: "Light up the LED connected from Pin 2 (Anode) to Pin 3 (Cathode).",
    targetP1: "Z",
    targetP2: "HIGH",
    targetP3: "LOW",
    explanation: "Current flows from HIGH (Anode) to LOW (Cathode). Pin 2 must be HIGH, Pin 3 must be LOW. Pin 1 must be Z to prevent current from leaking into other LEDs.",
  },
  {
    id: 2,
    question: "Light up the LED connected from Pin 1 (Anode) to Pin 2 (Cathode).",
    targetP1: "HIGH",
    targetP2: "LOW",
    targetP3: "Z",
    explanation: "Pin 1 must be HIGH (5V) to supply current, Pin 2 must be LOW (GND) to sink it. Pin 3 must be disconnected (High-Z).",
  },
  {
    id: 3,
    question: "Light up the LED connected from Pin 3 (Anode) to Pin 1 (Cathode).",
    targetP1: "LOW",
    targetP2: "Z",
    targetP3: "HIGH",
    explanation: "Pin 3 is the Anode, so it must be HIGH. Pin 1 is the Cathode, so it must be LOW. Pin 2 is placed in High-Z.",
  }
];

export function CharlieplexingChallenge() {
  const [currentCh, setCurrentCh] = useState(0);
  const [p1, setP1] = useState<PinState>("?");
  const [p2, setP2] = useState<PinState>("?");
  const [p3, setP3] = useState<PinState>("?");
  const [showResult, setShowResult] = useState(false);

  const challenge = challenges[currentCh];

  const checkAnswer = () => {
    setShowResult(true);
  };

  const nextChallenge = () => {
    setShowResult(false);
    setP1("?");
    setP2("?");
    setP3("?");
    setCurrentCh((prev) => (prev + 1) % challenges.length);
  };

  const isCorrect = p1 === challenge.targetP1 && p2 === challenge.targetP2 && p3 === challenge.targetP3;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 md:p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all mt-12">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Interactive Challenge</h3>
          <p className="text-sm text-slate-500">Test your Charlieplexing knowledge</p>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800/50">
            <span className="text-xs font-bold uppercase tracking-widest text-green-500 mb-2 block">Question {currentCh + 1} of {challenges.length}</span>
            <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
              {challenge.question}
            </p>
          </div>

          <div className="flex gap-4 justify-center py-4">
            {[
              { label: "Pin 1", val: p1, set: setP1 },
              { label: "Pin 2", val: p2, set: setP2 },
              { label: "Pin 3", val: p3, set: setP3 },
            ].map((pin, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase">{pin.label}</label>
                <select 
                  value={pin.val}
                  onChange={(e) => {
                    pin.set(e.target.value as PinState);
                    setShowResult(false);
                  }}
                  className="w-20 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-center font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none cursor-pointer"
                >
                  <option value="?">?</option>
                  <option value="HIGH">HIGH</option>
                  <option value="LOW">LOW</option>
                  <option value="Z">Z</option>
                </select>
              </div>
            ))}
          </div>

          {!showResult ? (
            <button
              onClick={checkAnswer}
              disabled={p1 === "?" || p2 === "?" || p3 === "?"}
              className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-slate-950 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Check Answer
            </button>
          ) : (
            <div className={`p-4 rounded-2xl border ${isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
              <div className="flex items-start gap-3">
                {isCorrect ? <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" /> : <XCircle className="h-6 w-6 text-red-500 shrink-0" />}
                <div>
                  <h4 className={`font-bold ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {isCorrect ? "Correct!" : "Not quite right."}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {challenge.explanation}
                  </p>
                  
                  {isCorrect && (
                    <button onClick={nextChallenge} className="mt-4 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                      Next Challenge →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
