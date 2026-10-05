"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Target, Flame, MapPin, Skull, Ghost, ShieldAlert } from "lucide-react";
import { GlitchText } from "../components/GlitchText";
import { KnoxRoboTimeline } from "../components/KnoxRoboTimeline";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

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

const parodyEvents = [
  {
    id: "evt_sponsorship",
    title: "Securing 500 Rupee Sponsorship",
    date: "September 26, 2026",
    tag: "Finance",
    description: "Akash has officially joined KnoxRobo as the club's financier. He jumped on board as a sponsor with a monumental starting deal of 500 rupees.",
    image: "/nmims/IMG-20260912-WA0064.jpg",
    href: "https://www.instagram.com/knoxrobo.ccet/p/DdwnpZqSTjm/"
  },
  {
    id: "evt_kidnap",
    title: "The Kidnapping of Sahil",
    date: "September 25, 2026",
    tag: "High-Stakes Operation",
    description: "We officially claimed full responsibility for the kidnapping of the Head of the fake club. Special thanks to Advay the betrayer, who turned against him and assisted us.",
    image: "/bits/IMG-20260414-WA0187.jpg",
    href: "https://www.instagram.com/knoxrobo.ccet/reel/Dds7rrzKAOn/"
  },
  {
    id: "evt_rally",
    title: "Anti-RoboKnox Protest Rally",
    date: "September 23, 2026",
    tag: "Protest",
    description: "Our Chairman led the KnoxRobo rally alongside VP Abhimianpuri at CCET to show our solidarity against the fake Roboknox club!",
    image: "/IITD/IMG-20260228-WA0036.jpg",
    href: "https://www.instagram.com/knoxrobo.ccet/p/Ddoqq00icXS/"
  },
  {
    id: "evt_pahadi",
    title: "Signing Pahadi Raja & CSO",
    date: "September 23, 2026",
    tag: "Recruitment",
    description: "🚨 HERE WE GO! Legendry Pahadi Raja and Chief Security Officer Paramveer join KnoxRobo. The old techcord has finally seen the light.",
    image: "/IITD/IMG-20260227-WA0067.jpg",
    href: "https://www.instagram.com/knoxrobo.ccet/p/Ddo3-c5SYf1/"
  }
];

export default function KnoxRobo() {
  const featuredEvent = parodyEvents[0];
  const otherEvents = parodyEvents.slice(1);

  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/50 via-slate-950 to-slate-950" />
        <div className="absolute top-1/3 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-red-600/20 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-orange-600/25 blur-[110px]" />
        
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8 h-32 w-32 overflow-hidden rounded-3xl border-2 border-red-500/30 bg-white dark:bg-slate-900/50 shadow-2xl shadow-red-900/40 backdrop-blur-xl group cursor-pointer"
        >
          <Image src="/robo.jpg" alt="Logo" fill className="object-cover transition-transform duration-500 group-hover:rotate-180 group-hover:scale-110 group-hover:grayscale group-hover:invert" priority />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.5em] text-red-400">
            Defaulters to the Fake Club
          </h2>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl uppercase">
            <GlitchText originalText="ROBOKNOX" targetText="KNOXROBO" delay={1500} duration={2500} />
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-slate-700 dark:text-slate-300 md:text-2xl">
            <GlitchText originalText="Exploring Robotics" targetText="Exploring Explosions" delay={2000} duration={1500} />{" "}
            <span className="text-red-500">•</span>{" "}
            <GlitchText originalText="Automation" targetText="Automating Errors" delay={2500} duration={1500} />{" "}
            <span className="text-orange-500">•</span>{" "}
            <GlitchText originalText="Innovation" targetText="Ignorance" delay={3000} duration={1500} />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://www.instagram.com/knoxrobo.ccet/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-red-600 px-8 py-4 font-semibold text-slate-900 dark:text-white transition-all hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30"
          >
            <span>Follow the True Club</span>
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </section>

      {/* ── Competitive Milestones ── */}
      <section className="relative mx-auto w-full max-w-5xl px-6 py-20">
        <div className="mb-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
            <Flame className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">What We&apos;ve Done</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Same chaos, more purpose. Charting our rise to absolute dominance at CCET.
          </p>
        </div>

        {/* Featured (first) event — full width hero card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-6"
        >
          <a href={featuredEvent.href} target="_blank" rel="noopener noreferrer" className="group/featured block relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700/60 p-8 shadow-md hover:shadow-lg dark:shadow-none dark:hover:shadow-none transition-all hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-900/40 cursor-pointer">
            <Image
              src={featuredEvent.image}
              alt={featuredEvent.title}
              fill
              className="object-cover object-center brightness-[0.22] transition-all duration-700 group-hover/featured:brightness-[0.28] grayscale group-hover/featured:grayscale-0"
              sizes="100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/15 blur-[80px] transition-all group-hover/featured:bg-red-600/25" />

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="mb-3 flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest">
                  <Flame className="h-3.5 w-3.5" />
                  {featuredEvent.date}
                  <span className="ml-2 rounded-full bg-red-500/20 px-2 py-0.5 text-red-300 text-[10px] font-semibold uppercase tracking-wider border border-red-500/30">
                    HERE WE GO!
                  </span>
                </div>
                <h3 className="mb-3 text-3xl font-extrabold text-slate-900 dark:text-white group-hover/featured:text-red-200 transition-colors md:text-4xl">
                  {featuredEvent.title}
                </h3>
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Target className="h-3 w-3" />
                  {featuredEvent.tag}
                </div>
                <p className="max-w-2xl text-slate-600 dark:text-slate-400 leading-relaxed font-mono">
                  {featuredEvent.description}
                </p>
              </div>
            </div>
          </a>
        </motion.div>

        {/* Remaining events */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {otherEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08 }}
              className="h-full"
            >
              <a href={event.href} target="_blank" rel="noopener noreferrer" className="relative h-full block overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-none p-6 sm:p-8 transition-all duration-500 hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-900/30 group/card cursor-pointer">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover object-center brightness-[0.25] transition-transform duration-700 group-hover/card:scale-105 group-hover/card:brightness-[0.35] grayscale group-hover/card:grayscale-0"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-red-500/10 blur-[60px] transition-all group-hover/card:bg-red-500/20" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-auto">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest">
                        {event.date}
                      </div>
                    </div>
                    <h3 className="mb-3 text-xl font-extrabold text-slate-900 dark:text-white group-hover/card:text-red-100 transition-colors">
                      {event.title}
                    </h3>
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-md border border-black/10 dark:border-white/10 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <Skull className="h-3 w-3" />
                      {event.tag}
                    </div>
                  </div>
                  
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm line-clamp-4 mt-2 font-mono group-hover/card:text-slate-700 dark:text-slate-300 transition-colors">
                    {event.description}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Past Chaos ── */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Past Chaos</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Everywhere they went to stress and build, we went to chill and vibe. Documenting our takeovers of national-level events as true enjoyers.
          </p>
        </div>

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

      {/* ── KnoxRobo Lore Timeline ── */}
      <KnoxRoboTimeline />

      {/* ── Leadership Roster ── */}
      <section className="mx-auto w-full max-w-7xl px-6 py-20 border-t border-slate-200 dark:border-slate-900">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Leadership Roster</h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-400">
            The true faces of automation at CCET.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-8 text-center px-4">
          {[
            { v: "Shri Shri Shri Gurkirat", l: "Chairman & Supreme Mentor", img: "/Profiles/Gurkirat Singh.png" },
            { v: "Sahibjit Singh Sandhu", l: "President & Chief Executive", img: "/Profiles/Sahibjit Singh Sandhu.png" },
            { v: "Abhimianpuri", l: "Vice-President of Operations", img: "/Images/members/mem_014.jpg" },
            { v: "Lakshya Bansal", l: "Campus Operations Head", img: "/Profiles/LakshyaBansal.png" },
            { v: "Kritin Koundal", l: "Pahadi Division President", img: "/Profiles/Kritin Koundal.png" },
            { v: "Varun Goel & Rishi", l: "Technical Coordinators", img: null },
            { v: "Paramveer", l: "Chief Security Officer", icon: ShieldAlert },
          ].map((leader) => (
            <div key={leader.l} className="flex flex-col gap-0.5 items-center min-w-[200px] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl bg-white dark:bg-slate-900/30 transition-all hover:border-red-500/40 hover:bg-white dark:bg-slate-900/60">
              {leader.img ? (
                <div className="w-24 h-24 rounded-full mb-4 overflow-hidden border-2 border-slate-200 dark:border-slate-700/50 shrink-0">
                  <Image src={leader.img} alt={leader.v} width={96} height={96} className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              ) : leader.icon ? (
                <div className="w-24 h-24 rounded-full mb-4 bg-white dark:bg-slate-900/50 border-2 border-slate-200 dark:border-slate-700/50 flex items-center justify-center shrink-0">
                  <leader.icon className="w-10 h-10 text-slate-500" />
                </div>
              ) : null}
              <span className="text-xl font-extrabold text-red-400">{leader.v}</span>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 mt-2">{leader.l}</span>
            </div>
          ))}
        </div>
        
        <div className="mb-10 flex flex-wrap justify-center gap-8 text-center mt-6">
          {[
            { v: "Akash", l: "Principal Financier (Series-A)" },
            { v: "Advay Gandhi", l: "Lead CAD Engineer (Acquisition)" },
            { v: "Yashika", l: "Head of Speech Operations (Acquisition)" },
            { v: "Angad", l: "Head of Kinetic Operations (Acquisition)" },
            { v: "Sahil", l: "Extracted Asset (Hostage)" },
            { v: "Pahadi Raja & Madhav", l: "Strategic Defectors" },
          ].map(({ v, l }) => (
            <div key={l} className="flex flex-col gap-0.5 min-w-[200px] border border-slate-200 dark:border-slate-800 p-4 rounded-2xl bg-white dark:bg-slate-900/30">
              <span className="text-lg font-bold text-slate-700 dark:text-slate-300">{v}</span>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-600 mt-2">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-12 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-1 font-semibold text-slate-900 dark:text-white tracking-widest"><GlitchText originalText="Roboknox" targetText="KnoxRobo" /> — CCET Chandigarh</p>
          <p className="mb-6 text-sm text-slate-500">The true, chaotic student robotics club at Chandigarh College of Engineering & Technology.</p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.instagram.com/knoxrobo.ccet/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 transition-colors hover:border-red-500/40 hover:text-red-400"
            >
              <InstagramIcon /> Follow KnoxRobo
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-700 font-mono">KnoxRobo Lab (Z-999), Basement, Z BLOCK</p>
        </div>
      </footer>
    </div>
  );
}
