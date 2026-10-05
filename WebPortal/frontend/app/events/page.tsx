"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Trophy, ArrowLeft, ArrowRight } from "lucide-react";
import eventsData from "../../data/events.json";

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950"></div>
      <div className="fixed top-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]"></div>

      {/* Header */}
      <div className="relative pt-24 pb-12 px-6">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-purple-400 transition-colors mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
              <Trophy className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
              Past Endeavours
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Explore our legacy of national competitions, hackathons, and hardware trials where Roboknox engineers pushed the limits of automation.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="flex-1 px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventsData.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group h-full"
              >
                <Link href={`/events/${event.id}`} className="block h-full">
                  <div className="flex flex-col h-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-8 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:bg-slate-100 dark:bg-slate-800/60 hover:shadow-2xl hover:shadow-purple-900/20">
                    <div className="mb-4 flex items-center gap-2 text-purple-400 text-sm font-semibold uppercase tracking-wider">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </div>
                    <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white group-hover:text-purple-300 transition-colors">
                      {event.title}
                    </h2>
                    
                    <div className="mb-6 inline-flex rounded-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {event.outcome}
                    </div>
                    
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed flex-1 line-clamp-3">
                      {event.description}
                    </p>

                    <div className="mt-8 flex items-center justify-between text-purple-500 border-t border-slate-200 dark:border-slate-800/50 pt-6">
                      <span className="font-semibold text-sm">View Full Gallery & Roster</span>
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
