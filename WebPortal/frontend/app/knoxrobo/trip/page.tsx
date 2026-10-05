"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { GlitchText } from "../../components/GlitchText";

const tripMemories = [
  {
    src: "/IITD/IMG-20260228-WA0036.jpg",
    label: "The Great Rally",
    desc: "Marching against the fake club at CCET. The true Chairman leading the charge.",
  },
  {
    src: "/bits/IMG-20260414-WA0187.jpg",
    label: "The Kidnapping Operation",
    desc: "Sahil was never seen the same again. Thanks to Advay.",
  },
  {
    src: "/nmims/IMG-20260912-WA0064.jpg",
    label: "The 500 Rupee Signing",
    desc: "Akash handing over the massive 500 rupee sponsorship check.",
  },
  {
    src: "/IITD/IMG-20260227-WA0067.jpg",
    label: "Pahadi Raja Joins",
    desc: "The old techcord finally realizes who the true defaulters are.",
  },
  {
    src: "/bits/IMG-20260414-WA0040~2.jpg",
    label: "Planning the Takeover",
    desc: "Late night strategies to overthrow the fake club.",
  },
  {
    src: "/IITD/IMG-20260301-WA0019.jpg",
    label: "Celebrating Chaos",
    desc: "Another successful day of automating errors and spreading ignorance.",
  }
];

export default function KnoxRoboTrip() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* ── Cinematic Hero ── */}
      <section className="relative flex h-[80vh] min-h-[600px] flex-col items-center justify-center overflow-hidden">
        <Image
          src="/IITD/IMG-20260228-WA0036.jpg"
          alt="KnoxRobo Rally"
          fill
          className="object-cover brightness-[0.25] grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-red-950/40" />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-red-400 backdrop-blur-md">
              Operation: Takeover
            </div>
            <h1 className="mb-6 text-5xl font-extrabold uppercase tracking-tight sm:text-7xl lg:text-8xl">
              <GlitchText originalText="The Defaulters Trip" targetText="The Defaulters Trip" delay={500} duration={3000} />
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-700 dark:text-slate-300 md:text-2xl font-mono">
              Documenting the chaos. One protest, kidnapping, and 500-rupee deal at a time.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-6 rounded-full border-2 border-red-500/50 flex justify-center p-1"
          >
            <div className="h-2 w-2 rounded-full bg-red-400" />
          </motion.div>
        </div>
      </section>

      {/* ── Trip Gallery ── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16">
          <Link href="/knoxrobo" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-semibold uppercase tracking-wider text-sm mb-6">
            <ChevronLeft className="h-4 w-4" /> Back to Base
          </Link>
          <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-300">
            Mission Briefings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tripMemories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-96 rounded-3xl overflow-hidden cursor-crosshair border border-slate-200 dark:border-slate-800"
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-950/90 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="backdrop-blur-md bg-white/40 dark:bg-black/40 border border-red-500/30 p-4 rounded-2xl">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-red-400 transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-mono">
                    {item.desc}
                  </p>
                </div>
              </div>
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
