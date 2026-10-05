"use client";

import { motion } from "framer-motion";
import { Paperclip, Fingerprint } from "lucide-react";

// The "unhinged but professional" lore events.
// Mixed formats: some are "polaroids", some are "classified documents", some are "sticky notes".
const EVIDENCE = [
  {
    id: "e1",
    date: "OCT 02, 2026",
    title: "THE ADVAY ACQUISITION",
    subtitle: "STRATEGIC TRANSFER",
    description: "Following irreconcilable differences regarding professional standards at RoboKnox, Lead CAD Engineer Advay Gandhi formally signs with KnoxRobo. A highly strategic acquisition for our mechanical division.",
    media: "image",
    src: null, 
    type: "document",
    rotation: "rotate-2",
    pos: "col-span-12 md:col-span-5 md:col-start-1 mt-10"
  },
  {
    id: "e2",
    date: "OCT 01, 2026",
    title: "MASS RECRUITMENT PROTOCOL",
    subtitle: "CAMPUS OPERATIONS",
    description: "Deployment of highly classified instructional media across campus networks to rapidly expand the syndicate's influence. The objective: complete organizational saturation.",
    media: "video",
    src: "/KnoxRobo%20recruitment%20...................%23robotics%20%23college%20%23ccet%20%23explorepage%20%23trendingpost%20%40kar.mp4",
    type: "polaroid",
    rotation: "-rotate-3",
    pos: "col-span-12 md:col-span-6 md:col-start-7 mt-0 md:-mt-10"
  },
  {
    id: "e3",
    date: "OCT 01, 2026",
    title: "EXECUTIVE SCREENING PROTOCOL",
    subtitle: "HR DEPLOYMENT",
    description: "President Sahibjit and Vice President Abhi executing rigorous closed-door candidate evaluations. Operations fueled exclusively by unyielding dedication and a single unit of Coca-Cola.",
    media: "image",
    src: null, 
    type: "polaroid",
    rotation: "rotate-[4deg]",
    pos: "col-span-12 md:col-span-5 md:col-start-2 mt-20"
  },
  {
    id: "e4",
    date: "SEP 30, 2026",
    title: "CROSS-FUNCTIONAL ACQUISITIONS",
    subtitle: "TALENT POACHING",
    description: "Strategic expansion finalized with the onboarding of Yashika (Head of Apostle of Speech) and Angad (Head of Beatles Dance Club). Rival offers were systematically declined in favor of superior operational doctrine.",
    media: "image",
    src: null,
    type: "document",
    rotation: "-rotate-2",
    pos: "col-span-12 md:col-span-6 md:col-start-7 mt-10 md:mt-32"
  },
  {
    id: "e5",
    date: "SEP 27, 2026",
    title: "BOARD OF DIRECTORS RATIFICATION",
    subtitle: "LEADERSHIP",
    description: "The 2026-2027 Executive Board is officially commissioned. The elite vanguard of the organization is now under the direct supervision of Mentor Shri Shri Shri Gurkirat.",
    media: "image",
    src: null,
    type: "polaroid",
    rotation: "-rotate-[5deg]",
    pos: "col-span-12 md:col-span-5 md:col-start-1 mt-20"
  },
  {
    id: "e6",
    date: "SEP 26, 2026",
    title: "SERIES-A FUNDING ROUND",
    subtitle: "FINANCIAL ACQUISITION",
    description: "Akash is officially unveiled as the primary KnoxRobo financier following the closure of a monumental 500 INR equity and sponsorship agreement. Institutional backing secured.",
    media: "image",
    src: null,
    type: "sticky",
    rotation: "rotate-3",
    pos: "col-span-12 md:col-span-4 md:col-start-8 mt-10 md:-mt-10"
  },
  {
    id: "e7",
    date: "SEP 25, 2026",
    title: "OPERATION EXTRACTION",
    subtitle: "TACTICAL MANEUVER",
    description: "KnoxRobo formally claims responsibility for the strategic extraction of the RoboKnox leadership. Operation executed flawlessly with critical intelligence provided by internal defectors.",
    media: "image",
    src: null,
    type: "document",
    rotation: "rotate-1",
    pos: "col-span-12 md:col-span-8 md:col-start-3 mt-20 mb-32"
  }
];

export function KnoxRoboTimeline() {
  return (
    <section className="relative w-full bg-stone-950 py-32 overflow-hidden font-mono shadow-[inset_0_0_150px_rgba(0,0,0,1)]">
      
      {/* Corkboard Texture / Grime Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />

      {/* The Red String (SVG) connecting the evidence */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block opacity-60">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path 
            d="M 25,10 L 75,25 L 30,45 L 80,65 L 25,75 L 85,85 L 50,95" 
            fill="none" 
            stroke="#dc2626" 
            strokeWidth="0.2" 
            strokeDasharray="1,0.5" 
            className="drop-shadow-[0_2px_4px_rgba(220,38,38,0.8)]"
          />
        </svg>
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-6">
        
        {/* Header - Stamped Folder Label */}
        <div className="mb-24 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="bg-[#dcd0b8] px-8 py-4 border-2 border-dashed border-stone-600 shadow-xl inline-block relative"
          >
            {/* Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/40 backdrop-blur-sm shadow-sm rotate-1" />
            
            <h2 className="text-4xl md:text-5xl font-black text-stone-900 uppercase tracking-tighter" style={{ fontFamily: 'Courier New, monospace' }}>
              CLASSIFIED DOSSIER
            </h2>
            <div className="absolute -bottom-4 -right-6 text-red-600 border-4 border-red-600 font-black text-2xl uppercase p-1 rounded rotate-[15deg] opacity-80 mix-blend-multiply">
              CONFIDENTIAL
            </div>
          </motion.div>
        </div>

        {/* The Evidence Board Grid */}
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          
          {EVIDENCE.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
                className={`${item.pos} ${item.rotation} relative group`}
              >
                
                {/* --- POLAROID STYLE --- */}
                {item.type === 'polaroid' && (
                  <div className="bg-[#f0f0f0] p-4 pb-16 shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-stone-300 relative transition-transform duration-500 hover:scale-105 hover:z-50 cursor-crosshair">
                    {/* Tape */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-[#e8e4db] shadow-sm rotate-2 opacity-90 border border-[#d8d4cb]" />
                    
                    <div className="w-full aspect-[4/3] bg-stone-900 relative overflow-hidden flex items-center justify-center border border-stone-400">
                      {item.src ? (
                        item.media === 'video' ? (
                          <video src={item.src} autoPlay muted loop playsInline className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:grayscale-0 transition-all duration-700" />
                        ) : (
                          <img src={item.src} alt={item.title} className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:grayscale-0 transition-all duration-700" />
                        )
                      ) : (
                         <div className="text-stone-700 font-bold uppercase tracking-widest text-sm flex flex-col items-center">
                           <Fingerprint className="w-12 h-12 mb-2 opacity-50" />
                           Intel Missing
                         </div>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="text-stone-800 font-bold text-lg leading-tight uppercase" style={{ fontFamily: "'Permanent Marker', cursive, sans-serif" }}>
                        {item.title}
                      </p>
                    </div>
                    <div className="absolute -bottom-6 -right-6 text-red-600/30 text-6xl font-black rotate-12 select-none pointer-events-none">
                      {index + 1}
                    </div>
                  </div>
                )}

                {/* --- CLASSIFIED DOCUMENT STYLE --- */}
                {item.type === 'document' && (
                  <div className="bg-[#e4d9c5] p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-[#c4b9a5] relative transition-transform duration-500 hover:scale-105 hover:z-50">
                    <Paperclip className="absolute -top-4 left-6 text-stone-600 w-8 h-8 rotate-12" />
                    
                    <div className="border-b-2 border-stone-800 pb-2 mb-4 flex justify-between items-end">
                      <span className="text-stone-500 font-bold text-xs uppercase tracking-widest">Case File: {item.id}</span>
                      <span className="text-stone-800 font-black text-sm uppercase">{item.date}</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-black text-stone-900 uppercase tracking-tighter leading-none mb-2" style={{ fontFamily: 'Courier New, monospace' }}>
                      {item.title}
                    </h3>
                    <div className="inline-block bg-black text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest px-2 py-1 mb-4">
                      {item.subtitle}
                    </div>
                    
                    <p className="text-stone-800 font-medium leading-relaxed text-sm md:text-base border-l-4 border-red-600 pl-4" style={{ fontFamily: 'Courier New, monospace' }}>
                      {item.description}
                    </p>

                    {/* Fake Redacted lines */}
                    <div className="mt-6 space-y-2 opacity-30 pointer-events-none">
                      <div className="h-4 bg-stone-900 w-full" />
                      <div className="h-4 bg-stone-900 w-5/6" />
                      <div className="h-4 bg-stone-900 w-4/6" />
                    </div>
                  </div>
                )}

                {/* --- STICKY NOTE STYLE --- */}
                {item.type === 'sticky' && (
                  <div className="bg-[#fef08a] p-6 shadow-[2px_10px_20px_rgba(0,0,0,0.4)] relative transition-transform duration-500 hover:scale-110 hover:z-50 max-w-xs mx-auto">
                     {/* Pin */}
                     <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-600 shadow-sm border border-red-800" />
                     
                     <h3 className="text-xl font-bold text-stone-900 uppercase leading-none mb-3 mt-4" style={{ fontFamily: "'Permanent Marker', cursive, sans-serif" }}>
                       {item.title}
                     </h3>
                     <p className="text-stone-800 font-medium leading-snug text-sm">
                       {item.description}
                     </p>
                  </div>
                )}

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
