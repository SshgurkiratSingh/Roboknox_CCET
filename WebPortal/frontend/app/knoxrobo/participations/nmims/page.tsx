"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Target, MapPin, IndianRupee } from "lucide-react";
import { KnoxRoboHero } from "../../../components/KnoxRoboHero";
import { KnoxRoboSpotlight } from "../../../components/KnoxRoboSpotlight";

export default function KnoxRoboNMIMS() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 selection:bg-red-500/30 relative">
      <KnoxRoboSpotlight />
      
      <KnoxRoboHero
        mediaSrc="/nmims/IMG-20260912-WA0064.jpg"
        mediaType="image"
        subtitle={<><Target className="h-4 w-4" /> Ignorance</>}
        title="NMIMS"
        targetText="NOT IN SYLLABUS"
        description="The historic location where Akash officially joined KnoxRobo as our financier."
        badges={
          <>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <MapPin className="h-4 w-4" /> Anviksha 2026
            </span>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <IndianRupee className="h-4 w-4" /> 500 INR Secured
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
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">The Epoch of Chaos</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-mono leading-relaxed text-lg mb-8">
                They called it &quot;The Epoch&quot;. We called it a minor inconvenience. The fake club showed up trying to make a statement, but we made history. This was the location where Akash officially jumped on board with a monumental starting deal of 500 rupees, proving our superiority once and for all.
              </p>
              
              <blockquote className="border-l-4 border-red-500 pl-6 py-4 italic bg-red-950/20 rounded-r-2xl backdrop-blur-md text-lg text-slate-700 dark:text-slate-300 shadow-xl shadow-red-900/10">
                "I saw their potential, and by potential, I mean their sheer audacity to exist. 500 rupees well spent."
                <footer className="text-red-400 text-sm mt-3 font-bold not-italic tracking-wider uppercase">— Akash (The Financier)</footer>
              </blockquote>
            </div>

            <div className="p-8 border border-red-900/40 bg-red-950/10 rounded-3xl backdrop-blur-md shadow-2xl shadow-red-900/10">
              <h3 className="text-slate-900 dark:text-white font-bold text-2xl mb-8 flex items-center gap-3">
                <IndianRupee className="h-7 w-7 text-green-500" /> Financial Takeover Timeline
              </h3>
              <div className="space-y-6">
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">DAY 1</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Arrived at NMIMS. Established dominance by ignoring the syllabus completely.</div>
                </div>
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">DAY 2</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Pitched the ultimate KnoxRobo vision to Akash during a coffee break.</div>
                </div>
                <div className="relative pl-8 border-l-0">
                  <div className="absolute w-4 h-4 bg-green-500 rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
                  <div className="text-green-400 text-sm font-extrabold tracking-widest mb-2">DAY 3</div>
                  <div className="text-slate-900 dark:text-white text-base font-mono font-bold">The bag is secured. 500 INR deposited into the KnoxRobo treasury. Fake club in shambles.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Media Section */}
          <div className="grid grid-cols-2 gap-6 lg:mt-20">
            <div className="space-y-6">
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/nmims/IMG-20260912-WA0009.jpg" alt="Evidence 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/nmims/IMG-20260912-WA0086.jpg" alt="Evidence 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/nmims/IMG-20260912-WA0089.jpg" alt="Evidence 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 bg-black shadow-2xl group">
                <video src="/nmims/My movie 7 (1).mp4" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" autoPlay muted loop playsInline />
                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
