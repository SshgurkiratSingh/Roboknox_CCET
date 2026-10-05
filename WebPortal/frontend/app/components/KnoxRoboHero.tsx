"use client";

import { motion } from "framer-motion";
import { GlitchText } from "./GlitchText";
import React from "react";

interface KnoxRoboHeroProps {
  mediaSrc: string;
  mediaType: "video" | "image";
  subtitle: React.ReactNode;
  title: string;
  targetText: string;
  description: string;
  badges?: React.ReactNode;
}

export function KnoxRoboHero({
  mediaSrc,
  mediaType,
  subtitle,
  title,
  targetText,
  description,
  badges,
}: KnoxRoboHeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] w-full flex flex-col items-center justify-center overflow-hidden bg-black z-10 border-b border-red-900/50">
      {/* Background Media */}
      {mediaType === "video" ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen grayscale"
        >
          <source src={mediaSrc} type="video/mp4" />
        </video>
      ) : (
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-40 grayscale"
          style={{ backgroundImage: `url(${mediaSrc})` }}
        />
      )}
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-slate-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl backdrop-blur-md bg-white/40 dark:bg-black/40 border border-red-900/30 shadow-2xl px-12"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-red-400 backdrop-blur-md">
          {subtitle}
        </div>
        
        <h1 className="mb-2 text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
          <GlitchText originalText={title} targetText={targetText} delay={500} duration={2500} />
        </h1>
        
        <p className="text-xl font-light text-slate-700 dark:text-slate-300 tracking-wider mb-6">
          {description}
        </p>

        {badges && (
          <div className="flex flex-wrap justify-center gap-4 text-sm font-mono text-slate-600 dark:text-slate-400">
            {badges}
          </div>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center z-10"
      >
        <p className="text-red-500/60 uppercase tracking-[0.3em] text-xs font-medium mb-4">Descend</p>
        <div className="w-[1px] h-24 bg-gradient-to-b from-red-600 to-transparent"></div>
      </motion.div>
    </section>
  );
}
