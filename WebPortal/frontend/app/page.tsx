"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Trophy, Calendar, Users } from "lucide-react";
import membersData from "../data/members.json";
import eventsData from "../data/events.json";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950 to-slate-950"></div>
        <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-600/20 blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-64 w-64 rounded-full bg-cyan-600/20 blur-[100px]"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8 h-32 w-32 overflow-hidden rounded-3xl border-2 border-emerald-500/30 bg-slate-900/50 shadow-2xl shadow-emerald-900/40 backdrop-blur-xl"
        >
          <Image
            src="/robo.jpg"
            alt="Roboknox Logo"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.5em] text-emerald-400">
            Official Robotics Club of CCET
          </h2>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            ROBOKNOX
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-slate-300 md:text-2xl">
            Exploring Robotics <span className="text-emerald-500">•</span> Automation <span className="text-cyan-500">•</span> Innovation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/workshops"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-emerald-500 px-8 py-4 font-semibold text-slate-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/30"
          >
            <span>Explore Workshops</span>
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-slate-800"
          >
            About Us
          </Link>
        </motion.div>
      </section>

      {/* Competitive Milestones Section */}
      <section className="relative mx-auto w-full max-w-5xl px-6 py-20">
        <div className="mb-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Competitive Milestones</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            A legacy of excellence across national-tier robotics competitions, hackathons, and hardware challenges.
          </p>
        </div>

        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:border-l-0 md:pl-0 pl-8">
          {/* Timeline Center Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -ml-[1px] bg-slate-800"></div>

          {eventsData.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative mb-16 md:flex md:justify-between md:items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute -left-[41px] top-4 md:relative md:left-0 md:top-0 md:mx-auto md:w-8 flex justify-center z-10">
                <div className="h-4 w-4 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] ring-4 ring-slate-950"></div>
              </div>

              {/* Content Card */}
              <div className="md:w-[45%]">
                <Link href={`/events/${event.id}`} className="block h-full group/card cursor-pointer">
                  <div className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:bg-slate-800/80 hover:shadow-xl hover:shadow-emerald-900/20">
                    <div className="mb-4 flex items-center gap-2 text-emerald-400 text-sm font-semibold uppercase tracking-wider">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </div>
                    <h3 className="mb-2 text-2xl font-bold text-white group-hover/card:text-emerald-300 transition-colors flex justify-between items-center">
                      {event.title}
                      <ChevronRight className="h-5 w-5 text-emerald-500 opacity-0 group-hover/card:opacity-100 group-hover/card:translate-x-1 transition-all" />
                    </h3>
                    <div className="mb-4 inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                      {event.outcome}
                    </div>
                    <p className="text-slate-400 leading-relaxed text-sm line-clamp-3">
                      {event.description}
                    </p>
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Primary Roster Section */}
      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <div className="mb-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
            <Users className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Primary Roster</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            The core engineers, designers, and innovators driving Roboknox forward.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...membersData]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((member) => (
            <Link href={`/members/${member.id}`} key={member.id} className="group block">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-center backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:bg-slate-800/80 hover:shadow-xl hover:shadow-cyan-900/20 h-full cursor-pointer"
              >
                <div className="relative mb-4 flex h-20 w-20 overflow-hidden items-center justify-center rounded-full bg-slate-800 text-2xl font-bold text-slate-400 group-hover:bg-cyan-900/30 group-hover:text-cyan-400 transition-colors">
                  {member.photo ? (
                    <Image src={member.photo} alt={member.name} fill className="object-cover" />
                  ) : (
                    member.name.charAt(0)
                  )}
                </div>
                <h3 className="mb-1 text-lg font-bold text-slate-200">{member.name}</h3>
                <p className="mb-6 text-xs text-slate-400 h-8">{member.discipline}</p>
                
                <div className="mt-auto flex gap-3">
                  {member.instagram && (
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-pink-600 hover:text-white"
                    >
                      <InstagramIcon />
                    </div>
                  )}
                  {member.linkedin && (
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-blue-600 hover:text-white"
                    >
                      <LinkedinIcon />
                    </div>
                  )}
                  {member.github && (
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white"
                    >
                      <GithubIcon />
                    </div>
                  )}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* About Us / Gallery Section */}
      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-20 border-t border-slate-900">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Our Legacy</h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-400">
            We are a passionate community of builders, engineers, and creators at CCET, Chandigarh. We participate in national robotics competitions, host workshops, and push the boundaries of automation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="group relative h-64 overflow-hidden rounded-2xl md:col-span-2 lg:col-span-2">
            <Image
              src="/Images/roboknoxteam.jpg"
              alt="Our Team at BITS Pilani"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-bold text-white">Our Team @ BITS Pilani</h4>
              <p className="text-sm text-slate-300">The core of Roboknox</p>
            </div>
          </div>
          
          <div className="group relative h-64 overflow-hidden rounded-2xl">
            <Image
              src="/Images/Bitspilanigroupphoto.jpg"
              alt="BITS Pilani Event"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-bold text-white">BITS Pilani</h4>
              <p className="text-sm text-slate-300">National Competitions</p>
            </div>
          </div>
          
          <div className="group relative h-64 overflow-hidden rounded-2xl">
            <Image
              src="/Images/iitdelhiwithroboknoxclub.jpg"
              alt="IIT Delhi Event"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-bold text-white">IIT Delhi</h4>
              <p className="text-sm text-slate-300">Techfests & Events</p>
            </div>
          </div>

          <div className="group relative h-64 overflow-hidden rounded-2xl md:col-span-2">
            <Image
              src="/Images/iitdelhigroupphotowithopponentteam.jpg"
              alt="IIT Delhi Competition"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-bold text-white">IIT Delhi (Tryst)</h4>
              <p className="text-sm text-slate-300">National Robotics Competition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10 text-center text-slate-500">
        <p>© {new Date().getFullYear()} Roboknox CCET. All rights reserved.</p>
        <p className="mt-2 text-sm">Building the future of automation.</p>
      </footer>
    </div>
  );
}
