"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Ghost, MapPin, Search } from "lucide-react";
import { KnoxRoboHero } from "../../../components/KnoxRoboHero";
import { KnoxRoboSpotlight } from "../../../components/KnoxRoboSpotlight";

export default function KnoxRoboBits() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 selection:bg-red-500/30 relative">
      <KnoxRoboSpotlight />
      
      <KnoxRoboHero
        mediaSrc="/bits/IMG-20260415-WA0036.jpg"
        mediaType="image"
        subtitle={<><Ghost className="h-4 w-4" /> Hostile Takeover</>}
        title="BITS PILANI"
        targetText="DESERT CHAOS"
        description="While they were calibrating line followers, we executed the most high-stakes operation in history."
        badges={
          <>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <MapPin className="h-4 w-4" /> Pilani Campus
            </span>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <Search className="h-4 w-4" /> Location of Kidnapping
            </span>
          </>
        }
      />

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <Link href="/knoxrobo/participations" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-semibold uppercase tracking-wider text-sm mb-16">
          <ChevronLeft className="h-4 w-4" /> Back to Participations
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Lore Section */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white group">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">The Real APOGEE</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-mono leading-relaxed text-lg mb-8">
                The fake club went to BITS Pilani thinking it was just another robotics competition. We went there with a different agenda. APOGEE 2026 will forever be remembered as the event where the takeover began.
              </p>
              
              <div className="flex flex-col gap-6 mt-8">
                <blockquote className="border-l-4 border-red-500 pl-6 py-4 italic bg-red-950/20 rounded-r-2xl backdrop-blur-md text-lg text-slate-700 dark:text-slate-300 shadow-xl shadow-red-900/10">
                  "I just went to get water and suddenly I was in KnoxRobo. Still not sure how it happened."
                  <footer className="text-red-400 text-sm mt-3 font-bold not-italic tracking-wider uppercase">— Sahil (The Target)</footer>
                </blockquote>
                <blockquote className="border-l-4 border-orange-500 pl-6 py-4 italic bg-orange-950/20 rounded-r-2xl backdrop-blur-md text-lg text-slate-700 dark:text-slate-300 shadow-xl shadow-orange-900/10">
                  "The hardest part of the operation was keeping a straight face while we did it."
                  <footer className="text-orange-400 text-sm mt-3 font-bold not-italic tracking-wider uppercase">— Advay (The Betrayer)</footer>
                </blockquote>
              </div>
            </div>

            <div className="p-8 border border-red-900/40 bg-red-950/10 rounded-3xl backdrop-blur-md shadow-2xl shadow-red-900/10">
              <h3 className="text-slate-900 dark:text-white font-bold text-2xl mb-8 flex items-center gap-3">
                <Search className="h-7 w-7 text-red-500" /> Operation Log: Kidnap Sahil
              </h3>
              <div className="space-y-6">
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">12:00 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Arrived in Pilani. Extreme heat. Target acquired visually.</div>
                </div>
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-500 rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">15:00 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Advay acts as the inside man, separating Sahil from the herd.</div>
                </div>
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">15:30 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">The techcord is severed. The bots are abandoned in the desert.</div>
                </div>
                <div className="relative pl-8 border-l-0">
                  <div className="absolute w-4 h-4 bg-red-500 rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">16:00 HRS</div>
                  <div className="text-slate-900 dark:text-white text-base font-mono font-bold">Sahil is successfully absorbed into the KnoxRobo collective.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Media Section */}
          <div className="grid grid-cols-2 gap-6 lg:mt-20">
            <div className="space-y-6">
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/bits/IMG-20260414-WA0228.jpg" alt="Evidence 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/bits/IMG-20260414-WA0187.jpg" alt="Evidence 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/bits/IMG-20260414-WA0215.jpg" alt="Evidence 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 bg-black shadow-2xl group">
                <video src="/bits/VID-20260411-WA0003.mp4" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" autoPlay muted loop playsInline />
                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
