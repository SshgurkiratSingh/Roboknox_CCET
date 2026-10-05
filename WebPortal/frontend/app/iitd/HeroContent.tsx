"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function HeroContent() {
  return (
    <>
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-blue-200/30 dark:bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium tracking-wider uppercase mb-6 inline-block">
            Tryst 2026
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-4"
        >
          IIT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-200">DELHI</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl text-slate-700 dark:text-slate-300 max-w-2xl font-light mb-12"
        >
          Where engineering meets competition. Witness the legacy of Roboknox at the capital's premier tech festival.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex gap-4"
        >
           <Link 
            href="/events"
            className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-black/10 dark:border-white/10 backdrop-blur-md transition-all font-medium"
          >
            Back to Events
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-blue-400/70" />
      </motion.div>
    </>
  );
}
