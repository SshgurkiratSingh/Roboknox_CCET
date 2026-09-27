"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Ghost, MapPin, Search } from "lucide-react";
import { GlitchText } from "../../../components/GlitchText";

export default function KnoxRoboBits() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── Hero ── */}
      <section className="relative flex h-[60vh] min-h-[500px] flex-col items-center justify-center overflow-hidden border-b border-red-900/50">
        <Image
          src="/bits/IMG-20260415-WA0036.jpg"
          alt="BITS Pilani Chaos"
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
              <Ghost className="h-4 w-4" /> Hostile Takeover
            </div>
            <h1 className="mb-6 text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
              <GlitchText originalText="BITS PILANI" targetText="DESERT CHAOS" delay={500} duration={2500} />
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-mono text-slate-400">
              <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
                <MapPin className="h-4 w-4" /> Pilani Campus
              </span>
              <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
                <Search className="h-4 w-4" /> Location of Kidnapping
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
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white group">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">The Real APOGEE</span>
            </h2>
            <div className="space-y-6 text-slate-400 font-mono leading-relaxed text-sm md:text-base">
              <p>
                The fake club went to BITS Pilani thinking it was just another robotics competition. We went there with a different agenda. APOGEE 2026 will forever be remembered as the event where the takeover began.
              </p>
              <p>
                While they were focused on calibrating their line followers, we were busy executing the most high-stakes operation in CCET history: The Kidnapping of Sahil.
              </p>
              <div className="p-4 border border-red-900/50 bg-red-950/20 rounded-xl mt-6">
                <h3 className="text-red-400 font-bold mb-2 uppercase text-xs tracking-widest">Operation Log:</h3>
                <p>Advay acted as the inside man. The techcord was severed. The bots were abandoned. Absolute desert chaos.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/bits/IMG-20260414-WA0228.jpg" alt="Evidence 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/bits/IMG-20260414-WA0187.jpg" alt="Evidence 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-800">
                <Image src="/bits/IMG-20260414-WA0215.jpg" alt="Evidence 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center">
                <video src="/bits/VID-20260411-WA0003.mp4" className="absolute inset-0 w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" autoPlay muted loop playsInline />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
