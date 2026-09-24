"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Cpu, Terminal, LayoutDashboard, Home, BookOpen } from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/workshops", label: "Workshops", icon: BookOpen },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 flex justify-center pt-6 px-4"
    >
      <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-slate-900/60 p-2 backdrop-blur-xl shadow-lg shadow-emerald-900/20">
        <div className="mr-4 flex items-center justify-center p-2">
          <Cpu className="h-6 w-6 text-emerald-400" />
        </div>
        
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-emerald-50" : "text-slate-400 hover:text-emerald-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-emerald-500/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
