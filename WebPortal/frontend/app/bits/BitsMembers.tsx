"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import eventsData from "../../data/events.json";
import membersData from "../../data/members.json";

// 3D Tilt Card Component
function TiltCard({ member }: { member: any }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative h-80 w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl group cursor-crosshair overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
        style={{ transform: "translateZ(30px)" }}
      >
        {member.photo ? (
          <Image src={member.photo} alt={member.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <span className="text-6xl text-slate-700 font-black">{member.name.charAt(0)}</span>
          </div>
        )}
      </div>

      <div 
        className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-10"
        style={{ transform: "translateZ(60px)" }}
      >
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-400 transition-colors">{member.name}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">{member.discipline}</p>
      </div>

      {/* Futuristic Scanline Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity" style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)" }}></div>
    </motion.div>
  );
}

export default function BitsMembers() {
  const event = eventsData.find((e) => e.id === "evt_apogee_0326");
  const participants = membersData
    .filter((m) => event?.participants.includes(m.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto pt-20">
      <div className="mb-20 text-center relative z-10" style={{ transform: "translateZ(0)" }}>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
          The Operatives
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: "1000px" }}>
        {participants.map((member) => (
          <TiltCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
