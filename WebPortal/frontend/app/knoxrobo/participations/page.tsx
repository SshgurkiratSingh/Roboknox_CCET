"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Skull, Ghost, Target } from "lucide-react";
import { GlitchText } from "../../components/GlitchText";

const participations = [
  {
    id: "part_iitd",
    title: "IIT Delhi: The Chill Zone",
    date: "February 2026",
    tag: "Fest Enjoyers",
    description: "While the fake club was stressing over winning, we were there purely for the vibes. Winning is temporary, enjoying the fest is eternal.",
    image: "/IITD/IMG20260227143337.jpg",
    icon: <Skull className="h-6 w-6 text-red-400" />,
    href: "/knoxrobo/participations/iitd"
  },
  {
    id: "part_bits",
    title: "BITS Pilani: Desert Chaos",
    date: "March 2026",
    tag: "Hostile Takeover",
    description: "The location of the famous Sahil kidnapping. We turned their 'techfest' into our playground. The bots were destroyed, but the legacy was born.",
    image: "/bits/IMG-20260415-WA0036.jpg",
    icon: <Ghost className="h-6 w-6 text-red-400" />,
    href: "/knoxrobo/participations/bits"
  },
  {
    id: "part_nmims",
    title: "NMIMS: Not In My Syllabus",
    date: "September 2026",
    tag: "Ignorance",
    description: "They called it an epoch. We called it a minor inconvenience. We showed up, broke things, and left with the 500-rupee sponsorship.",
    image: "/nmims/IMG-20260912-WA0064.jpg",
    icon: <Target className="h-6 w-6 text-red-400" />,
    href: "/knoxrobo/participations/nmims"
  }
];

export default function KnoxRoboParticipations() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* ── Header ── */}
      <section className="relative pt-32 pb-16 px-6 text-center border-b border-red-900/50 bg-gradient-to-b from-red-950/20 to-slate-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-red-400 backdrop-blur-md">
            The Fake Club&apos;s Nightmare
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 uppercase tracking-tight">
            <GlitchText originalText="Past Chaos" targetText="Past Chaos" delay={200} duration={2000} />
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-mono">
            Everywhere they went to stress and build, we went to chill and vibe. Documenting our takeovers of national-level events as true enjoyers.
          </p>
        </motion.div>
      </section>

      {/* ── Participation List ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Link href="/knoxrobo" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-semibold uppercase tracking-wider text-sm mb-12">
          <ChevronLeft className="h-4 w-4" /> Return to Base
        </Link>

        <div className="space-y-12">
          {participations.map((part, index) => (
            <motion.div
              key={part.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link href={part.href} className="group relative flex flex-col md:flex-row gap-8 items-center bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 hover:border-red-500/40 transition-colors cursor-pointer">
                <div className="w-full md:w-2/5 h-64 relative rounded-2xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700/50">
                  <Image
                    src={part.image}
                    alt={part.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-red-950/20 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                        {part.icon}
                      </div>
                      <div>
                        <div className="text-red-400 font-bold uppercase tracking-widest text-xs mb-1">{part.date}</div>
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-red-950/50 border border-red-900/50 px-2 py-0.5 text-[10px] font-semibold text-red-300 uppercase">
                          {part.tag}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 group-hover:text-red-300 transition-colors">
                    {part.title}
                  </h2>
                  
                  <p className="text-slate-600 dark:text-slate-400 font-mono leading-relaxed">
                    {part.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Footer Link ── */}
      <footer className="border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 py-12 text-center">
        <Link href="/knoxrobo" className="text-slate-500 hover:text-red-400 transition-colors font-mono text-sm">
          [ Return to KnoxRobo HQ ]
        </Link>
      </footer>
    </div>
  );
}
