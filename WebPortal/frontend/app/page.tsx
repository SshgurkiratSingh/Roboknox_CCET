"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Trophy,
  Calendar,
  MapPin,
  Globe,
} from "lucide-react";
import eventsData from "../data/events.json";



const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// Event type tag — neutral, no ranking emphasis
function getEventTag(id: string): string {
  if (id.includes("hack")) return "Hackathon";
  if (id.includes("apogee") || id.includes("bits")) return "Techfest · BITS Pilani";
  if (id.includes("tryst") || id.includes("iitd")) return "Techfest · IIT Delhi";
  if (id.includes("nmims")) return "Techfest · NMIMS";
  if (id.includes("iam3d")) return "Workshop";
  return "Event";
}

// Trip photos for the gallery — real shots from each competition
const galleryItems = [
  {
    src: "/bits/IMG-20260414-WA0187.jpg",
    alt: "Roboknox team at BITS Pilani APOGEE 2026",
    label: "BITS Pilani — APOGEE 2026",
    sub: "Techfest · March 2026 · 15 members",
    colSpan: "md:col-span-2",
    height: "h-80",
  },
  {
    src: "/bits/IMG-20260414-WA0040~2.jpg",
    alt: "Roboknox team at BITS Pilani",
    label: "Moneyball & Riot Story",
    sub: "Strategy events at APOGEE",
    colSpan: "",
    height: "h-80",
  },
  {
    src: "/bits/IMG-20260415-WA0036.jpg",
    alt: "Roboknox at robot combat event",
    label: "Robowars",
    sub: "Combat robotics at APOGEE",
    colSpan: "",
    height: "h-64",
  },
  {
    src: "/IITD/IMG-20260228-WA0036.jpg",
    alt: "Roboknox team at IIT Delhi Tryst 2026",
    label: "IIT Delhi — Tryst 2026",
    sub: "National robotics event · February 2026",
    colSpan: "md:col-span-2",
    height: "h-64",
  },
  {
    src: "/nmims/IMG-20260912-WA0064.jpg",
    alt: "Roboknox team at NMIMS Anviksha 2026",
    label: "NMIMS Anviksha 2026",
    sub: "The Epoch · September 2026",
    colSpan: "",
    height: "h-64",
  },
  {
    src: "/IITD/IMG-20260227-WA0067.jpg",
    alt: "Roboknox at IIT Delhi Tryst",
    label: "IIT Delhi · Tryst",
    sub: "Robotics competition · February 2026",
    colSpan: "md:col-span-3",
    height: "h-64",
  },
];

const statItems = [
  { icon: <Trophy className="h-5 w-5 text-blue-400" />, value: "5+", label: "Competitions" },
  { icon: <Globe className="h-5 w-5 text-blue-400" />, value: "IIT · BITS · NMIMS", label: "Venues" },

  { icon: <MapPin className="h-5 w-5 text-slate-600 dark:text-slate-400" />, value: "National Level", label: "Competitions" },
];

export default function Home() {
  const featuredEvent = eventsData.find((e) => e.id === "evt_apogee_0326")!;
  const otherEvents = eventsData.filter((e) => e.id !== "evt_apogee_0326" && e.id !== "evt_cphack_0926");

  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
        {/* Background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 dark:from-blue-900/50 via-white dark:via-slate-950 to-white dark:to-slate-950" />
        <div className="absolute top-1/3 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-blue-200/60 dark:bg-blue-600/20 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-purple-200/60 dark:bg-purple-600/25 blur-[110px]" />
        {/* Grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8 h-32 w-32 overflow-hidden rounded-3xl border-2 border-blue-500/30 bg-white dark:bg-slate-900/50 shadow-2xl shadow-blue-900/40 backdrop-blur-xl"
        >
          <Image src="/robo.jpg" alt="Roboknox Logo" fill className="object-cover" priority />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.5em] text-blue-400">
            Robotics Club · CCET Chandigarh
          </h2>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            ROBOKNOX
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-slate-700 dark:text-slate-300 md:text-2xl">
            Robotics{" "}
            <span className="text-blue-500">•</span> Automation{" "}
            <span className="text-purple-500">•</span> Electronics
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/workshops"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-500 px-8 py-4 font-semibold text-slate-950 transition-all hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <span>Explore Workshops</span>
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white dark:bg-slate-900/50 px-8 py-4 font-semibold text-slate-900 dark:text-white backdrop-blur-sm transition-colors hover:bg-slate-100 dark:bg-slate-800"
          >
            Our Legacy
          </Link>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {statItems.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-2 text-sm backdrop-blur-sm"
            >
              {s.icon}
              <span className="font-bold text-slate-900 dark:text-white">{s.value}</span>
              <span className="text-slate-600 dark:text-slate-400">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Competitive Milestones ── */}
      <section id="events" className="relative mx-auto w-full max-w-5xl px-6 py-20">
        <div className="mb-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-200/30 dark:bg-blue-500/10 text-blue-400">
            <MapPin className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Where We&apos;ve Been</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            From IIT Delhi to BITS Pilani and beyond — competing, building, and learning at national-tier events.
          </p>
        </div>

        {/* Featured (first) event — full width hero card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-6"
        >
          <Link
            href="/bits"
            className="group/featured block"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700/60 p-8 shadow-md hover:shadow-lg dark:shadow-none dark:hover:shadow-none transition-all hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-900/40">
              {/* Background photo */}
              <Image
                src="/bits/IMG-20260414-WA0187.jpg"
                alt="BITS Pilani APOGEE"
                fill
                className="object-cover object-center brightness-[0.22] transition-all duration-700 group-hover/featured:brightness-[0.28]"
                sizes="100vw"
              />
              {/* Gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30" />
              {/* Corner glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 dark:bg-blue-600/15 blur-[80px] transition-all group-hover/featured:bg-blue-300/60 dark:bg-blue-600/25" />

              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
                    <Calendar className="h-3.5 w-3.5" />
                    {featuredEvent.date}
                    <span className="ml-2 rounded-full bg-blue-200/60 dark:bg-blue-500/20 px-2 py-0.5 text-blue-300 text-[10px] font-semibold uppercase tracking-wider border border-blue-500/30">
                      Featured
                    </span>
                  </div>
                  <h3 className="mb-3 text-3xl font-extrabold text-slate-900 dark:text-white group-hover/featured:text-blue-200 transition-colors md:text-4xl">
                    {featuredEvent.title}
                  </h3>
                  <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    <MapPin className="h-3 w-3" />
                    {getEventTag(featuredEvent.id)}
                  </div>
                  <p className="max-w-2xl text-slate-600 dark:text-slate-400 leading-relaxed">
                    {featuredEvent.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center justify-center self-center sm:self-auto">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-200/30 dark:bg-blue-500/10 text-blue-400 transition-all group-hover/featured:bg-blue-200/60 dark:bg-blue-500/20 group-hover/featured:translate-x-1">
                    <ChevronRight className="h-6 w-6" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Remaining events — premium image cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherEvents.map((event, index) => {
            const href =
              event.id === "evt_tryst_0226"
                ? "/iitd"
                : event.id === "evt_apogee_0326"
                ? "/bits"
                : event.id === "evt_nmims_0926"
                ? "/nmims"
                : event.id === "evt_iam3d_0126"
                ? "/iam3d"
                : event.id === "evt_cphack_0926"
                ? "/cphack"
                : `/events/${event.id}`;

            const bgImage = event.images?.[0];

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.08 }}
                className="h-full"
              >
                <Link href={href} className="block h-full group/card">
                  <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-none p-6 sm:p-8 transition-all duration-500 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-900/30">
                    
                    {/* Background Layer */}
                    {bgImage ? (
                      <>
                        <Image
                          src={bgImage}
                          alt={event.title}
                          fill
                          className="object-cover object-center brightness-[0.25] transition-transform duration-700 group-hover/card:scale-105 group-hover/card:brightness-[0.35]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 opacity-80 group-hover/card:opacity-100 transition-opacity">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                      </div>
                    )}
                    
                    {/* Corner Glow */}
                    <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-200/30 dark:bg-blue-500/10 blur-[60px] transition-all group-hover/card:bg-blue-200/60 dark:bg-blue-500/20" />

                    {/* Content */}
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-auto">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
                            <Calendar className="h-3.5 w-3.5" />
                            {event.date}
                          </div>
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-black/10 dark:border-white/10 text-slate-900 dark:text-white backdrop-blur-md transition-all group-hover/card:bg-blue-200/60 dark:bg-blue-500/20 group-hover/card:text-blue-300 group-hover/card:translate-x-1">
                            <ChevronRight className="h-4 w-4" />
                          </div>
                        </div>
                        <h3 className="mb-3 text-2xl font-extrabold text-slate-900 dark:text-white group-hover/card:text-blue-100 transition-colors">
                          {event.title}
                        </h3>
                        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-md border border-black/10 dark:border-white/10 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <MapPin className="h-3 w-3" />
                          {getEventTag(event.id)}
                        </div>
                      </div>
                      
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm line-clamp-3 mt-2 group-hover/card:text-slate-700 dark:text-slate-300 transition-colors">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Our Legacy Gallery ── */}
      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-20 border-t border-slate-200 dark:border-slate-900">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Our Legacy</h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-400">
            Roboknox is a student-run robotics club at CCET, Chandigarh. We design and build robots, participate in national competitions, and run hands-on workshops for students interested in electronics and automation.
          </p>
        </div>

        {/* Stats strip */}
        <div className="mb-10 flex flex-wrap justify-center gap-8 text-center">
          {[
            { v: "5+", l: "National Competitions" },
            { v: "IIT Delhi", l: "Tryst Techfest" },
            { v: "BITS Pilani", l: "APOGEE Techfest" },
            { v: "NMIMS", l: "Anviksha 2026" },
          ].map(({ v, l }) => (
            <div key={l} className="flex flex-col gap-0.5">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{v}</span>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">{l}</span>
            </div>
          ))}
        </div>

        {/* Photo mosaic */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07 }}
              className={`group relative overflow-hidden rounded-2xl ${item.colSpan} ${item.height}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent transition-all duration-300 group-hover:from-slate-950/95" />
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.label}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{item.sub}</p>
              </div>
              {/* Top shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Social Feed (Instagram) ── */}
      <section className="mx-auto w-full max-w-7xl px-6 py-20 border-t border-slate-200 dark:border-slate-900">
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-50 dark:bg-slate-950">
                  <InstagramIcon />
                </div>
              </div>
              <h2 className="text-3xl font-bold">@roboknox.ccet</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400">Follow our latest updates, behind the scenes, and robotics tutorials.</p>
          </div>
          <a 
            href="https://www.instagram.com/roboknox.ccet/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-3 font-bold text-slate-900 dark:text-white shadow-lg shadow-pink-500/25 transition-transform hover:scale-105"
          >
            Follow on Instagram
          </a>
        </div>

        {/* Native Instagram Embed */}
        <div className="flex justify-center w-full mt-12">
          <iframe 
            src="https://www.instagram.com/p/DdwRgimlCHf/embed" 
            width="400" 
            height="480" 
            frameBorder="0" 
            scrolling="no" 
            allowTransparency={true}
            className="w-full max-w-[400px] rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl bg-white"
          ></iframe>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-12 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-1 font-semibold text-slate-900 dark:text-white">Roboknox — CCET Chandigarh</p>
          <p className="mb-6 text-sm text-slate-500">A student robotics club at Chandigarh College of Engineering & Technology.</p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.instagram.com/roboknox.ccet/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 transition-colors hover:border-pink-500/40 hover:text-pink-400"
            >
              <InstagramIcon /> Instagram
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-700">© {new Date().getFullYear()} Roboknox CCET. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
