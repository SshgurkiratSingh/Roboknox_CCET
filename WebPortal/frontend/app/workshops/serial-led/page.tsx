"use client";

import React from "react";
import { motion } from "framer-motion";
import SerialLedPortal from "./SerialLedPortal";

export default function SerialLedPage() {
  return (
    <div className="flex w-full flex-col items-center px-6 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl"
      >
        <header className="mb-10 flex flex-col gap-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            Serial LED Update Portal
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-400">
            Push LED frames directly from your PC over USB serial. Connect, paste your command payload, and watch the device respond in real time.
          </p>
        </header>
        
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-1 shadow-2xl backdrop-blur-xl">
          <div className="rounded-[1.4rem] bg-slate-50 dark:bg-slate-950/80 p-6">
            <SerialLedPortal />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
