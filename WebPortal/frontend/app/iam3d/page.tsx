"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const photos = [
  {
    src: "/IAM3D/Phot1.png",
    alt: "Roboknox team with their 3D-printed rover at IAM3D",
    caption: "The team with the completed FDM rover",
  },
  {
    src: "/IAM3D/photo2.png",
    alt: "Team member at IAM3D Additive Manufacturing event",
    caption: "IAM3D — January 2026",
  },
];

const highlights = [
  { label: "Type", value: "Workshop · In-house" },
  { label: "Date", value: "January 2026" },
  { label: "Tech", value: "FDM 3D Printing" },
  { label: "Outcome", value: "Functional rover completed" },
  { label: "Team size", value: "4 members" },
];

export default function Iam3dPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 relative">

      {/* ── Cinematic Hero ── */}
      <section className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden bg-black">
        {/* Background photo */}
        <Image
          src="/IAM3D/Phot1.png"
          alt="IAM3D background"
          fill
          className="object-cover object-center opacity-30"
          priority
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-slate-950" />

        {/* Title card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-black/10 dark:border-white/10 shadow-2xl"
        >
          <h2 className="text-blue-400 font-medium tracking-[0.5em] text-sm md:text-base uppercase mb-4">
            Additive Manufacturing
          </h2>
          <h1 className="text-5xl md:text-7xl font-thin text-slate-900 dark:text-white tracking-widest mb-2">
            IAM3D
          </h1>
          <p className="text-lg md:text-2xl font-light text-slate-700 dark:text-slate-300 tracking-wider">
            FDM Rover Project · January 2026
          </p>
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
            <h2 className="text-2xl font-bold mb-4">About the project</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Three Roboknox members took on the IAM3D Additive Manufacturing challenge —
              designing and 3D-printing a fully functional robotic rover using FDM technology.
              The rover was built to navigate an arena, collect props, and deposit them into a
              central goal. The project covered mechanical design, part tolerancing,
              electronics integration, and on-site assembly.
            </p>
          </div>

          {/* Quick-facts */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 flex flex-col gap-3">
            {highlights.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between text-sm border-b border-slate-200 dark:border-slate-800/60 pb-2 last:border-0 last:pb-0">
                <span className="text-slate-500 uppercase tracking-wider text-xs">{label}</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Photo Gallery ── */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-8"
        >
          Photos
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 aspect-[4/5]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-sm text-slate-700 dark:text-slate-300 font-medium">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Footer nav ── */}
      <div className="relative z-10 border-t border-slate-200 dark:border-slate-800 py-8 text-center">
        <Link href="/#about" className="text-sm text-slate-500 hover:text-blue-400 transition">
          ← Back to events
        </Link>
      </div>

    </main>
  );
}
