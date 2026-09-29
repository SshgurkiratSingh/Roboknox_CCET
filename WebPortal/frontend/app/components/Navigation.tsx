"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Cpu, Terminal, LayoutDashboard, Home, BookOpen, MapPin } from "lucide-react";

const navItems = [
  { path: "/", label: "Overview", icon: Home },
  { path: "/#events", label: "Where We've Been", icon: MapPin },
  { path: "/workshops", label: "Workshops", icon: BookOpen },
];

export function Navigation() {
  const pathname = usePathname() || "";
  const isKnoxRobo = pathname.startsWith("/knoxrobo");
  const isOpenday = pathname.startsWith("/openday");

  if (isOpenday) {
    return null;
  }

  const currentNavItems = isKnoxRobo 
    ? [
        { path: "/knoxrobo", label: "Overview", icon: Home },
        { path: "/knoxrobo/trip", label: "Missions & Trips", icon: MapPin },
        { path: "/knoxrobo/participations", label: "Past Chaos", icon: BookOpen },
      ]
    : navItems;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex flex-col"
    >
      {/* Announcement Banner */}
      {isKnoxRobo ? (
        <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-800 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md w-full">
          KNOXROBO is claiming full responsibility for the kidnapping of Sahil.{" "}
          <a 
            href="https://www.instagram.com/knoxrobo.ccet/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-2 hover:text-red-200 ml-1 transition-colors"
          >
            Join the true club &rarr;
          </a>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md w-full">
          ROBOKNOX is conducting recruitment for its 2026–27 team, open to all four branches.{" "}
          <a 
            href="https://docs.google.com/forms/d/14RH6cCPUjjhse-PPg2VOylf5852f1h6jAdYkHJ2HZ78" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-2 hover:text-blue-200 ml-1 transition-colors"
          >
            Apply Now &rarr;
          </a>
        </div>
      )}

      <div className="border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-xl w-full">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href={isKnoxRobo ? "/knoxrobo" : "/"} className="flex items-center gap-4 group">
          <div className={`relative flex items-center justify-center h-10 w-10 overflow-hidden rounded-xl border ${isKnoxRobo ? 'border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.15)] group-hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] group-hover:border-red-500/40' : 'border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:border-blue-500/40'} transition-all duration-300`}>
            <Image 
              src="/robo.jpg" 
              alt="Logo" 
              fill 
              className={`object-cover transition-transform duration-500 group-hover:scale-110 ${isKnoxRobo ? 'grayscale invert' : ''}`} 
            />
          </div>
          <span className={`font-extrabold text-xl tracking-[0.1em] text-white transition-colors ${isKnoxRobo ? 'group-hover:text-red-300' : 'group-hover:text-blue-300'}`}>
            {isKnoxRobo ? 'KNOXROBO' : 'ROBOKNOX'}
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-1">
          {currentNavItems.map((item) => {
            const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== "/" && item.path !== "/knoxrobo");
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive 
                    ? (isKnoxRobo ? "text-red-400" : "text-blue-400") 
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute bottom-0 left-4 right-4 h-0.5 rounded-t-full ${isKnoxRobo ? 'bg-red-500' : 'bg-blue-500'}`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center">
          <a
            href={isKnoxRobo ? "https://www.instagram.com/knoxrobo.ccet/" : "https://docs.google.com/forms/d/14RH6cCPUjjhse-PPg2VOylf5852f1h6jAdYkHJ2HZ78"}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-full bg-white text-slate-950 transition-colors ${isKnoxRobo ? 'hover:bg-red-500 hover:text-white' : 'hover:bg-blue-400'}`}
          >
            {isKnoxRobo ? "Join the True Club" : "Join the Club"}
          </a>
        </div>
      </div>
      </div>
    </motion.nav>
  );
}
