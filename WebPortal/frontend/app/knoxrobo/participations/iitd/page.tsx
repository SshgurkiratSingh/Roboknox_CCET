"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Skull, MapPin, ShieldAlert, PlayCircle } from "lucide-react";
import { KnoxRoboHero } from "../../../components/KnoxRoboHero";
import { KnoxRoboSpotlight } from "../../../components/KnoxRoboSpotlight";
import { KnoxRoboExperienceZone } from "../../../components/KnoxRoboExperienceZone";

export default function KnoxRoboIITD() {
  const [showExperienceZone, setShowExperienceZone] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 selection:bg-red-500/30 relative">
      <KnoxRoboSpotlight />
      
      <KnoxRoboHero
        mediaSrc="/IITD/IMG20260227143337.jpg"
        mediaType="image"
        subtitle={<><Skull className="h-4 w-4" /> Vibing</>}
        title="IIT DELHI"
        targetText="THE CHILL ZONE"
        description="While they were stressing over code loops, we were simply enjoying the fest."
        badges={
          <>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <MapPin className="h-4 w-4" /> Tryst Techfest
            </span>
            <span className="flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded border border-red-900/30">
              <ShieldAlert className="h-4 w-4" /> Fest Enjoyers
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
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">The Anti-Tryst</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-mono leading-relaxed text-lg mb-8">
                The fake club packed their tools and headed to IIT Delhi hoping to prove their engineering prowess. We went there to prove that taking it easy is the real victory. No stress, just immaculate vibes all around.
              </p>
              <blockquote className="border-l-4 border-red-500 pl-6 py-4 italic bg-red-950/20 rounded-r-2xl backdrop-blur-md text-lg text-slate-700 dark:text-slate-300 shadow-xl shadow-red-900/10">
                "They brought soldering irons and multimeters. We brought sunglasses and good vibes. Guess who had a better time?"
                <footer className="text-red-400 text-sm mt-3 font-bold not-italic tracking-wider uppercase">— Our Chairman</footer>
              </blockquote>
            </div>

            <div className="p-8 border border-red-900/40 bg-red-950/10 rounded-3xl backdrop-blur-md shadow-2xl shadow-red-900/10">
              <h3 className="text-slate-900 dark:text-white font-bold text-2xl mb-8 flex items-center gap-3">
                <ShieldAlert className="h-7 w-7 text-red-500" /> Timeline of Chill
              </h3>
              <div className="space-y-6">
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">09:00 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Arrived at IIT Delhi. Immediately abandoned the arena.</div>
                </div>
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-500 rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">11:30 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Secured iced lattes. The fake club is currently debugging a null pointer exception.</div>
                </div>
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute w-4 h-4 bg-red-950 border-2 border-red-500 rounded-full -left-[9px] top-1" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">15:00 HRS</div>
                  <div className="text-slate-700 dark:text-slate-300 text-base font-mono">Nap time on the lawn. Peak productivity achieved.</div>
                </div>
                <div className="relative pl-8 border-l-0">
                  <div className="absolute w-4 h-4 bg-red-500 rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
                  <div className="text-red-400 text-sm font-extrabold tracking-widest mb-2">18:00 HRS</div>
                  <div className="text-slate-900 dark:text-white text-base font-mono font-bold">Declared absolute victory over stress.</div>
                </div>
              </div>
            </div>

            {/* Launch Experience Zone Button */}
            <div className="mt-12 p-8 border-2 border-red-500/50 bg-gradient-to-br from-red-950/40 to-black rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(220,38,38,0.15)] flex flex-col items-center text-center">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">Access Live Feed</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm font-mono">View classified on-ground footage and export story frames.</p>
              <button 
                onClick={() => setShowExperienceZone(true)}
                className="flex items-center gap-3 bg-red-600 hover:bg-red-500 text-slate-900 dark:text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
              >
                <PlayCircle className="w-6 h-6" />
                Launch Experience Zone
              </button>
            </div>
          </div>

          {/* Media Section */}
          <div className="grid grid-cols-2 gap-6 lg:mt-20">
            <div className="space-y-6 pt-12">
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/IITD/IMG-20260228-WA0032.jpg" alt="Evidence 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 bg-black shadow-2xl group">
                <video src="/IITD/VID-20260227-WA0032.mp4" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" autoPlay muted loop playsInline />
                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay pointer-events-none" />
              </div>
              <div className="relative h-72 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/IITD/IMG-20260227-WA0067.jpg" alt="Sponsor Banner Team Photo" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/IITD/IMG-20260226-WA0022.jpg" alt="Evidence 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-80 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/IITD/IMG-20260228-WA0036.jpg" alt="Evidence 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <div className="relative h-64 rounded-3xl overflow-hidden border border-red-900/30 shadow-2xl">
                <Image src="/IITD/IMG-20260301-WA0019.jpg" alt="Metro Ride" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Experience Zone Modal */}
      <AnimatePresence>
        {showExperienceZone && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50"
          >
            {/* 
              Since KnoxRoboExperienceZone now returns a full-screen fixed container,
              we just render it here when active. We can also modify KnoxRoboExperienceZone
              to accept an onClose prop if we want the internal X button to work.
              But it currently uses window.history.back(), let's pass a prop instead.
            */}
            <div className="absolute inset-0 z-50">
              <KnoxRoboExperienceZone onClose={() => setShowExperienceZone(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
