"use client";

import { motion } from "framer-motion";
import NmimsGallery from "./NmimsGallery";
import NmimsMembers from "./NmimsMembers";

export default function NmimsPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 selection:bg-purple-500/30 relative">
      
      {/* Cinematic Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black z-10">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
        >
          <source src="/nmims/My movie 7 (1).mp4" type="video/mp4" />
        </video>
        
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-950" />

        {/* Minimalist Frosted Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-black/10 dark:border-white/10 shadow-2xl"
        >
          <h2 className="text-purple-400 font-medium tracking-[0.5em] text-sm md:text-base uppercase mb-4">NMIMS Techfest</h2>
          <h1 className="text-6xl md:text-8xl font-thin text-slate-900 dark:text-white tracking-widest mb-2">ANVIKSHA</h1>
          <p className="text-xl md:text-3xl font-light text-slate-700 dark:text-slate-300 tracking-wider">The Epoch 2026</p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center z-10"
        >
          <p className="text-slate-900 dark:text-white/40 uppercase tracking-[0.3em] text-xs font-medium mb-4">Explore Event</p>
          <div className="w-[1px] h-24 bg-gradient-to-b from-purple-500 to-transparent"></div>
        </motion.div>
      </section>

      {/* Media Gallery Section */}
      <section className="relative z-10 border-t border-black/10 dark:border-white/10 pt-20 pb-32">
        <NmimsGallery />
      </section>

      {/* Members Section */}
      <section className="relative z-10 pb-32">
        <NmimsMembers />
      </section>

    </main>
  );
}
