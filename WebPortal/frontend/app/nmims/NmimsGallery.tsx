"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";

const nmimsImages = [
  { id: "img1", src: "/nmims/IMG-20260912-WA0009.jpg" },
  { id: "img2", src: "/nmims/IMG-20260912-WA0064.jpg" },
  { id: "img3", src: "/nmims/IMG-20260912-WA0086.jpg" },
  { id: "img4", src: "/nmims/IMG-20260912-WA0089.jpg" },
  { id: "img5", src: "/nmims/IMG-20260912-WA0100.jpg" },
  { id: "img6", src: "/nmims/IMG20260912173906.jpg" },
];

function MagneticImage({ img, isHovered, hasHoveredItem, setHoveredImage }: any) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const magneticX = useSpring(x, springConfig);
  const magneticY = useSpring(y, springConfig);

  const innerX = useTransform(magneticX, (val) => -val * 0.8);
  const innerY = useTransform(magneticY, (val) => -val * 0.8);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHoveredImage(null);
  };

  return (
    <motion.div
      ref={ref}
      layout
      onMouseEnter={() => setHoveredImage(img.id)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: isHovered ? "45%" : hasHoveredItem ? "20%" : "30%",
        height: isHovered ? "400px" : "300px",
        flexGrow: isHovered ? 2 : 1,
        x: magneticX,
        y: magneticY,
      }}
      transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }}
      className={`relative rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 cursor-crosshair min-w-[200px] shadow-2xl z-10 transition-all duration-300 ${
        hasHoveredItem && !isHovered ? "opacity-30 grayscale blur-[2px]" : ""
      }`}
    >
      {/* Inner Image with Parallax and Scale */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ x: innerX, y: innerY }}
        animate={{ scale: isHovered ? 1.15 : 1.05 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <Image 
          src={img.src} 
          alt="NMIMS Memory" 
          fill 
          className="object-cover" 
        />
      </motion.div>

      {/* Glassmorphic Caption Bar */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-white/40 dark:bg-black/40 backdrop-blur-md border-t border-black/10 dark:border-white/10"
          >
            <p className="text-slate-900 dark:text-white/90 font-medium text-sm md:text-base tracking-wide">
              Anviksha 2026 Archive
            </p>
            <p className="text-slate-900 dark:text-white/50 text-xs mt-1 uppercase tracking-widest">
              Location: NMIMS Campus
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function NmimsGallery() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  return (
    <div className="w-full relative">
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            The Epoch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Experience the memories.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {nmimsImages.map((img) => (
            <MagneticImage 
              key={img.id}
              img={img}
              isHovered={hoveredImage === img.id}
              hasHoveredItem={hoveredImage !== null}
              setHoveredImage={setHoveredImage}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
