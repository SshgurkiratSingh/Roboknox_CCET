"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Zap, ChevronRight, Terminal, Cpu, Activity, BookOpen } from "lucide-react";
import workshopsData from "../../data/workshops.json";
import lessonsData from "../../data/lessons.json";

type Workshop = {
  id: string;
  title: string;
  subtitle: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  highlights: string[];
  icon: "cube" | "bot" | "cloud";
  path: string;
};

const workshops = workshopsData as Workshop[];

const icons: Record<Workshop["icon"], React.ReactElement> = {
  cube: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10">
      <path
        d="M8 14 24 6l16 8-16 8-16-8Zm0 6 16 8v12L8 32V20Zm32 0L24 28v12l16-8V20Z"
        className="fill-blue-300"
      />
      <path
        d="M24 22 8 14m16 8 16-8"
        className="stroke-blue-200"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  ),
  bot: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10">
      <rect
        x="8"
        y="14"
        width="32"
        height="22"
        rx="6"
        className="fill-blue-300"
      />
      <circle cx="18" cy="25" r="3" className="fill-slate-950" />
      <circle cx="30" cy="25" r="3" className="fill-slate-950" />
      <path
        d="M24 6v6"
        className="stroke-blue-200"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10">
      <path
        d="M18 36h15a9 9 0 0 0 0-18 11 11 0 0 0-21-2 8 8 0 0 0 6 20Z"
        className="fill-blue-300"
      />
      <path
        d="M14 32h21"
        className="stroke-blue-200"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function WorkshopsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-4">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent"
        >
          Workshop Projects
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-lg text-slate-600 dark:text-slate-400"
        >
          Explore curated projects with step-by-step guides, wiring diagrams, code, and animations for hands-on learning.
        </motion.p>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {workshops.map((workshop) => (
          <motion.div key={workshop.id} variants={itemVariants}>
            <Link
              href={workshop.path}
              className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 backdrop-blur-sm transition-all hover:border-blue-400/50 hover:bg-slate-100 dark:bg-slate-800/80 hover:shadow-lg hover:shadow-blue-900/20"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-blue-400">
                      {workshop.level}
                    </span>
                    <h2 className="mt-2 text-xl font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                      {workshop.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {workshop.subtitle}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-blue-500/20 bg-blue-200/30 dark:bg-blue-500/10 p-3 transition-transform group-hover:scale-110 group-hover:bg-blue-200/60 dark:bg-blue-500/20">
                    {icons[workshop.icon]}
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="rounded-full border border-slate-700 bg-slate-100 dark:bg-slate-800/80 px-3 py-1">
                    {workshop.duration}
                  </span>
                  {workshop.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-700 bg-slate-100 dark:bg-slate-800/80 px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-400">
                View Project
                <span className="transition-transform group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Interactive Lessons Section */}
      <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-10">
        <header className="mb-8 flex flex-col gap-2">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            Interactive Lessons
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Deep-dive tutorials with live simulators. Master the theory before you build.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {lessonsData.map((lesson) => (
            <Link key={lesson.id} href={lesson.path}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 backdrop-blur-sm transition-all hover:border-blue-400/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:shadow-lg hover:shadow-blue-900/10 relative overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/5 blur-xl transition-all group-hover:bg-blue-500/10"></div>
                
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {lesson.category}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${lesson.difficulty === 'Beginner' ? 'text-green-500' : 'text-amber-500'}`}>
                      {lesson.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                    {lesson.description}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center text-xs font-bold text-blue-500 group-hover:text-blue-400 transition-colors">
                  Start Lesson &rarr;
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-10">
        <header className="mb-6 flex flex-col gap-2">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            PC Portals
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Direct access to our internal development tools and dashboards.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Serial LED Card */}
          <Link href="/workshops/serial-led">
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-8 backdrop-blur-xl transition-all hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-200/30 dark:bg-blue-500/10 blur-3xl transition-all group-hover:bg-blue-200/60 dark:bg-blue-500/20"></div>
              <Code className="mb-6 h-12 w-12 text-blue-400" />
              <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">Serial LED Portal</h3>
              <p className="mb-6 text-slate-600 dark:text-slate-400">
                Connect over USB and push LED frames directly to your controller using the Web Serial API.
              </p>
              <span className="inline-flex items-center gap-2 font-medium text-blue-400">
                Launch Portal <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.div>
          </Link>

          {/* IoT Dashboard Card */}
          <Link href="/workshops/iot-dashboard">
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-8 backdrop-blur-xl transition-all hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-900/20"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl transition-all group-hover:bg-purple-500/20"></div>
              <Zap className="mb-6 h-12 w-12 text-purple-400" />
              <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">IoT Dashboard</h3>
              <p className="mb-6 text-slate-600 dark:text-slate-400">
                Connect to MQTT brokers, monitor sensors, and control devices with live interactive widgets.
              </p>
              <span className="inline-flex items-center gap-2 font-medium text-purple-400">
                Launch Dashboard <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}
