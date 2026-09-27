"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Skull, MapPin, ShieldAlert } from "lucide-react";
import { GlitchText } from "../../../components/GlitchText";

export default function KnoxRoboIITD() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── Hero ── */}
      <section className="relative flex h-[60vh] min-h-[500px] flex-col items-center justify-center overflow-hidden border-b border-red-900/50">
        <Image
          src="/IITD/IMG20260227143337.jpg"
          alt="IIT Delhi Chaos"
          fill
          className="object-cover brightness-[0.2] grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red-600/10 blur-[120px] rounded-full" />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-red-400 backdrop-blur-md">
              <Skull className="h-4 w-4" /> Vibing
            </div>
            <h1 className="mb-6 text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
              <GlitchText originalText="IIT DELHI" targetText="THE CHILL ZONE" delay={500} duration={2500} />
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-mono text-slate-400">
              <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
                <MapPin className="h-4 w-4" /> Tryst Techfest
              </span>
              <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
                <ShieldAlert className="h-4 w-4" /> Fest Enjoyers
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Link href="/knoxrobo/participations" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-semibold uppercase tracking-wider text-sm mb-12">
          <ChevronLeft className="h-4 w-4" /> Back to Participations
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/IITD/IMG-20260228-WA0032.jpg" alt="Evidence 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center">
                <video src="/IITD/VID-20260227-WA0032.mp4" className="absolute inset-0 w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" autoPlay muted loop playsInline />
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/IITD/IMG-20260226-WA0022.jpg" alt="Evidence 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/IITD/IMG-20260228-WA0036.jpg" alt="Evidence 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-6 text-white group">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">The Anti-Tryst</span>
            </h2>
            <div className="space-y-6 text-slate-400 font-mono leading-relaxed text-sm md:text-base mb-8">
              <p>
                The fake club packed their tools and headed to IIT Delhi hoping to prove their engineering prowess. We went there to prove that taking it easy is the real victory.
              </p>
              <p>
                While they were stressing over code loops and sensor calibration, we were simply enjoying the fest. No stress, just immaculate vibes all around.
              </p>
              
              <blockquote className="border-l-4 border-red-500 pl-4 py-2 italic bg-slate-900/50 rounded-r-lg">
                "They brought soldering irons and multimeters. We brought sunglasses and good vibes. Guess who had a better time?"
                <footer className="text-red-400 text-xs mt-2 font-bold not-italic">— Our Chairman</footer>
              </blockquote>
            </div>

            <div className="p-6 border border-slate-800 bg-slate-900/40 rounded-2xl">
              <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-red-500" /> Timeline of Chill
              </h3>
              <div className="space-y-4">
                <div className="relative pl-6 border-l border-slate-700">
                  <div className="absolute w-3 h-3 bg-slate-700 rounded-full -left-[6.5px] top-1.5" />
                  <div className="text-red-400 text-xs font-bold mb-1">09:00 HRS</div>
                  <div className="text-slate-300 text-sm">Arrived at IIT Delhi. Immediately abandoned the arena.</div>
                </div>
                <div className="relative pl-6 border-l border-slate-700">
                  <div className="absolute w-3 h-3 bg-red-500 rounded-full -left-[6.5px] top-1.5" />
                  <div className="text-red-400 text-xs font-bold mb-1">11:30 HRS</div>
                  <div className="text-slate-300 text-sm">Secured iced lattes. The fake club is currently debugging a null pointer exception.</div>
                </div>
                <div className="relative pl-6 border-l border-slate-700">
                  <div className="absolute w-3 h-3 bg-slate-700 rounded-full -left-[6.5px] top-1.5" />
                  <div className="text-red-400 text-xs font-bold mb-1">15:00 HRS</div>
                  <div className="text-slate-300 text-sm">Nap time on the lawn. Peak productivity achieved.</div>
                </div>
                <div className="relative pl-6 border-l-0 border-slate-700">
                  <div className="absolute w-3 h-3 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] rounded-full -left-[6.5px] top-1.5" />
                  <div className="text-red-400 text-xs font-bold mb-1">18:00 HRS</div>
                  <div className="text-slate-300 text-sm font-semibold text-white">Declared absolute victory over stress.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
