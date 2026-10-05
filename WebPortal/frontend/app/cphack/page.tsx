"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  { label: "Event", value: "Chandigarh Police Hackathon" },
  { label: "Date", value: "September 2026" },
  { label: "Scale", value: "572 competing teams" },
  { label: "Result", value: "National Finalists — Top 15" },
  { label: "Team size", value: "3 members" },
];

export default function CphackPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 relative">

      {/* ── Cinematic Hero ── */}
      <section className="relative flex min-h-[85vh] w-full flex-col items-center justify-center overflow-hidden bg-black">
        {/* Background photo */}
        <Image
          src="/ChandigarhHackathon/fab46820-5029-416d-8743-57c5b1b6a870.jpeg"
          alt="Roboknox team at Chandigarh Police Hackathon"
          fill
          className="object-cover object-center opacity-35"
          priority
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-slate-950" />

        {/* Title card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-black/10 dark:border-white/10 shadow-2xl max-w-xl"
        >
          <h2 className="text-blue-400 font-medium tracking-[0.5em] text-sm md:text-base uppercase mb-4">
            National Hackathon
          </h2>
          <h1 className="text-4xl md:text-6xl font-thin text-slate-900 dark:text-white tracking-widest mb-3">
            CHANDIGARH POLICE
          </h1>
          <p className="text-lg md:text-2xl font-light text-slate-700 dark:text-slate-300 tracking-wider">
            Hackathon 2026
          </p>
          <div className="mt-5 rounded-full border border-blue-500/40 bg-blue-500/15 px-4 py-1.5 text-sm font-semibold text-blue-300">
            Top 15 of 572 Teams · National Finalists
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center z-10"
        >
          <p className="text-slate-900 dark:text-white/40 uppercase tracking-[0.3em] text-xs font-medium mb-4">Explore</p>
          <div className="w-[1px] h-24 bg-gradient-to-b from-blue-500 to-transparent" />
        </motion.div>
      </section>

      {/* ── About ── */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 items-start"
        >
          <div>
            <h2 className="text-2xl font-bold mb-4">About the hackathon</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Roboknox represented CCET at the Chandigarh Police National Hackathon,
              competing against 572 teams from across the country. The team built and
              presented a hardware prototype addressing a real-world policing challenge,
              successfully advancing through preliminary rounds to secure a place among
              the national finalists — finishing in the top 15.
            </p>
          </div>

          {/* Quick-facts */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 flex flex-col gap-3">
            {highlights.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between text-sm border-b border-slate-200 dark:border-slate-800/60 pb-2 last:border-0 last:pb-0"
              >
                <span className="text-slate-500 uppercase tracking-wider text-xs">{label}</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Photo ── */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-8"
        >
          Photos
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 aspect-video"
        >
          <Image
            src="/ChandigarhHackathon/fab46820-5029-416d-8743-57c5b1b6a870.jpeg"
            alt="Roboknox team at Chandigarh Police Hackathon with their hardware prototype"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-4 right-4 text-sm text-slate-700 dark:text-slate-300 font-medium">
            Team with their hardware prototype · Chandigarh Police National Hackathon 2026
          </p>
        </motion.div>
      </section>

      {/* ── Footer nav ── */}
      <div className="relative z-10 border-t border-slate-200 dark:border-slate-800 py-8 text-center">
        <Link href="/#events" className="text-sm text-slate-500 hover:text-blue-400 transition">
          ← Back to events
        </Link>
      </div>

    </main>
  );
}
