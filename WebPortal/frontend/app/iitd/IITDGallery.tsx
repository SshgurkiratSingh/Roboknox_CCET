"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const photos = [
  "/IITD/IMG-20260226-WA0022.jpg",
  "/IITD/IMG-20260227-WA0067.jpg",
  "/IITD/IMG-20260228-WA0032.jpg",
  "/IITD/IMG-20260228-WA0036.jpg",
  "/IITD/IMG-20260301-WA0019.jpg",
  "/IITD/IMG20260227143337.jpg",
];

const videos = [
  "/IITD/VID-20260301-WA0047.mp4",
  "/IITD/VID-20260301-WA0055.mp4",
  "/IITD/VID-20260301-WA0111.mp4",
  "/IITD/VID-20260803-WA0051.mp4",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function IITDGallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="mb-16 text-center">
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300"
          >
            Event Highlights
          </motion.h2>
          <motion.p variants={itemVariants} className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            A visual showcase of our hardware, systems, and engineering team at the capital's premier technology festival.
          </motion.p>
        </div>

        {/* Photos Masonry/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {photos.map((src, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${
                hoveredIndex !== null && hoveredIndex !== index ? "grayscale brightness-50 scale-95" : "scale-100"
              }`}
            >
              <Image
                src={src}
                alt={`IITD Memory ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="w-full backdrop-blur-md bg-white/10 p-4 rounded-xl border border-white/20 transform translate-y-4 hover:translate-y-0 transition-transform">
                  <p className="text-slate-900 dark:text-white font-semibold">IIT Delhi Chapter</p>
                  <p className="text-blue-400 text-sm">Tryst 2026</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Videos Section */}
        <div className="mb-16 text-center">
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white"
          >
            Kinematics & Control
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((src, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl group flex items-center justify-center"
            >
              <video
                src={src}
                className="w-full max-h-[80vh] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                muted
                loop
                playsInline
                onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
                onMouseOut={(e) => {
                  const video = e.target as HTMLVideoElement;
                  video.pause();
                  video.currentTime = 0;
                }}
              />
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-white/40 dark:bg-black/40 group-hover:bg-transparent transition-colors duration-300">
                <div className="w-16 h-16 rounded-full bg-blue-500/80 backdrop-blur-md flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
                  <svg className="w-8 h-8 text-slate-900 dark:text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
