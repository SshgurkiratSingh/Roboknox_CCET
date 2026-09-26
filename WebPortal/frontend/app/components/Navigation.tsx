"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Cpu, Terminal, LayoutDashboard, Home, BookOpen } from "lucide-react";

const navItems = [
  { path: "/", label: "Overview", icon: Home },
  { path: "/workshops", label: "Workshops", icon: BookOpen },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
            <Cpu className="h-6 w-6 text-blue-400" />
          </div>
          <span className="font-bold text-xl tracking-wide text-white group-hover:text-blue-300 transition-colors">
            ROBOKNOX
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "text-blue-400" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-500 rounded-t-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center">
          <Link
            href="https://docs.google.com/forms/d/14RH6cCPUjjhse-PPg2VOylf5852f1h6jAdYkHJ2HZ78"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-full bg-white text-slate-950 hover:bg-blue-400 transition-colors"
          >
            Join the Club
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
