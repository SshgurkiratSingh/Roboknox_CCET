"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import eventsData from "../../data/events.json";
import { Cpu, Users, Trophy, MapPin, Zap, Maximize } from "lucide-react";

const stats = [
  { icon: <Cpu className="w-8 h-8 text-blue-400" />, label: "Projects Built", value: "15+" },
  { icon: <Users className="w-8 h-8 text-purple-400" />, label: "Active Members", value: "30+" },
  { icon: <Trophy className="w-8 h-8 text-yellow-400" />, label: "National Events", value: "5" },
];

export default function OpenDayPage() {
  // Collect all images from events for a rotating gallery
  const allImages = eventsData.flatMap((event) => event.images || []);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  const startFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log("Fullscreen request failed", err);
      });
    }
    setIsStarted(true);
  };

  useEffect(() => {
    if (allImages.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [allImages.length]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black text-slate-50 font-sans selection:bg-blue-500/30">
      
      <AnimatePresence>
        {!isStarted && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            onClick={startFullscreen}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950/90 backdrop-blur-xl cursor-pointer group"
          >
            <div className="flex flex-col items-center gap-6 p-12 rounded-3xl border border-black/10 dark:border-white/10 bg-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-900/20 transition-all duration-300">
              <Maximize className="w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform" />
              <h2 className="text-3xl font-bold tracking-widest uppercase text-slate-900 dark:text-white">Click to Begin</h2>
              <p className="text-slate-600 dark:text-slate-400">Enter Kiosk Mode</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Background Video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
      >
        <source src="/bits/VID-20260412-WA0240.mp4" type="video/mp4" />
      </video>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
      <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay" />
      
      {/* Grain / Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
      />

      {/* ── Main Layout Grid ── */}
      <div className="relative z-10 h-full w-full p-8 md:p-12 flex flex-col justify-between">
        
        {/* Top Header Section */}
        <div className="flex justify-between items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 w-max px-4 py-1.5 rounded-full">
              <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-semibold tracking-widest uppercase text-slate-800 dark:text-slate-200">CCET Robotics Club</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 drop-shadow-2xl">
              ROBOKNOX
            </h1>
            <p className="text-xl md:text-3xl font-light tracking-wide text-blue-200 mt-2">
              Engineering the Future. Join the Revolution.
            </p>
          </motion.div>

        </div>

        {/* Middle Section - Dynamic Photo Gallery & Live Stats */}
        <div className="flex-1 flex items-center justify-between gap-12 my-10">
          
          {/* Live Stats */}
          <div className="flex flex-col gap-6 w-1/4">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="flex items-center gap-5 bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 p-5 rounded-2xl hover:bg-slate-100 dark:bg-slate-800/80 transition-colors"
              >
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl shadow-inner border border-slate-200 dark:border-slate-800">
                  {stat.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white">{stat.value}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dynamic Photo Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="flex-1 h-full max-h-[550px] relative rounded-[2.5rem] overflow-hidden border border-black/10 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-md shadow-[0_0_80px_rgba(59,130,246,0.15)] group"
          >
            {/* Subtle inner glow / frame */}
            <div className="absolute inset-0 z-20 border-2 border-white/5 rounded-[2.5rem] pointer-events-none mix-blend-overlay" />
            
            <AnimatePresence mode="wait">
              {allImages.length > 0 && (
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, filter: "blur(12px)", scale: 1.1 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1.0 }}
                  exit={{ opacity: 0, filter: "blur(12px)", scale: 0.95 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={allImages[currentImageIndex]}
                    alt="Roboknox Showcase"
                    fill
                    className="object-cover"
                  />
                  {/* Cinematic vignettes */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/80 via-transparent to-blue-500/10 z-10 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent z-10" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Bottom Section - Auto-playing Journey Marquee */}
        <div className="w-full mt-auto">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-sm text-slate-600 dark:text-slate-400 font-bold uppercase tracking-[0.2em]">Our Legacy Journey</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-slate-700 to-transparent" />
          </div>
          
          <div className="relative flex overflow-x-hidden group bg-white dark:bg-slate-900/40 backdrop-blur-lg border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xl">
            <motion.div 
              className="flex whitespace-nowrap gap-16"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 30, // Smooth scroll duration
              }}
            >
              {/* We duplicate the list to make the loop seamless */}
              {[...eventsData, ...eventsData].map((event, idx) => (
                <div key={idx} className="flex flex-col gap-2 min-w-[300px]">
                  <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
                    <MapPin className="w-3.5 h-3.5" />
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 truncate">{event.title}</h3>
                  <p className="text-sm font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full w-max mt-1">
                    {event.outcome}
                  </p>
                </div>
              ))}
            </motion.div>
            
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none rounded-l-2xl" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none rounded-r-2xl" />
          </div>
        </div>

      </div>
    </main>
  );
}
