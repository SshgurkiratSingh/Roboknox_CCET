"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import colorsData from "../../data/bits_colors.json";

const videos = [
  "/bits/VID-20260410-WA0099.mp4",
  "/bits/VID-20260411-WA0003.mp4",
  "/bits/VID-20260411-WA0005.mp4",
  "/bits/VID-20260412-WA0240.mp4",
  "/bits/VID-20260413-WA0077.mp4",
  "/bits/VID-20260414-WA0016.mp4",
  "/bits/VID-20260414-WA0018.mp4",
  "/bits/VID-20260415-WA0086.mp4",
  "/bits/VID-20260415-WA0087(1).mp4",
  "/bits/VID-20260415-WA0092.mp4",
  "/bits/VID-20260415-WA0093.mp4",
  "/bits/VID-20260415-WA0095.mp4",
  "/bits/VID20260411191730.mp4",
  "/bits/VID20260412154017 (1).mp4",
  "/bits/VID20260413021159.mp4"
];

const bentoImages = [
  { id: "img1", src: "/bits/IMG-20260410-WA0235.jpg" },
  { id: "img2", src: "/bits/IMG-20260414-WA0040~2.jpg" },
  { id: "img3", src: "/bits/IMG-20260414-WA0066.jpg" },
  { id: "img4", src: "/bits/IMG-20260414-WA0187.jpg" },
  { id: "img5", src: "/bits/IMG-20260414-WA0209~2.jpg" },
  { id: "img6", src: "/bits/IMG-20260414-WA0215.jpg" },
  { id: "img7", src: "/bits/IMG-20260414-WA0228.jpg" },
  { id: "img8", src: "/bits/IMG-20260415-WA0036.jpg" },
  { id: "img9", src: "/bits/IMG-20260415-WA0055.jpg" },
  { id: "img10", src: "/bits/IMG-20260415-WA0113.jpg" },
  { id: "img11", src: "/bits/IMG-20260416-WA0017.jpg" },
  { id: "img12", src: "/bits/IMG20260412165200.jpg" },
  { id: "img13", src: "/bits/IMG20260412165237.jpg" },
  { id: "img14", src: "/bits/IMG20260413093504.jpg" },
  { id: "img15", src: "/bits/IMG_20260415_062355.jpg" }
];

function MagneticImage({ img, isHovered, hasHoveredItem, onHoverColor, setHoveredImage }: any) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for magnetic tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid movement
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const magneticX = useSpring(x, springConfig);
  const magneticY = useSpring(y, springConfig);

  // Inverse transform for the inner image to create Ken Burns parallax
  const innerX = useTransform(magneticX, (val) => -val * 0.8);
  const innerY = useTransform(magneticY, (val) => -val * 0.8);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    // Calculate distance from center, scale down slightly for the container
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHoveredImage(null);
    onHoverColor(null);
  };

  const activeColor = (colorsData as any)[img.src] || "#1e3a8a";

  return (
    <motion.div
      ref={ref}
      layout
      onMouseEnter={() => {
        setHoveredImage(img.id);
        onHoverColor(activeColor);
      }}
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
      className={`relative rounded-3xl overflow-hidden border border-white/5 cursor-crosshair min-w-[200px] shadow-2xl z-10 transition-all duration-300 ${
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
          alt="BITS Memory" 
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
              APOGEE 2026 Archive
            </p>
            <p className="text-slate-900 dark:text-white/50 text-xs mt-1 uppercase tracking-widest">
              Location: Pilani Campus
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function BitsGallery({ onHoverColor }: { onHoverColor: (color: string | null) => void }) {
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  return (
    <div className="w-full relative">
      
      {/* Video Gallery Section */}
      <div className="py-24 px-6 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          The Action
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg mb-16">
          Click any feed to expand to cinematic view.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {videos.map((vid, i) => (
            <motion.div 
              layoutId={`video-${vid}`}
              key={i} 
              onClick={() => setHoveredVideo(vid)}
              className="aspect-video relative rounded-2xl overflow-hidden border border-white/5 bg-white dark:bg-slate-900 group cursor-pointer shadow-lg"
            >
              <video 
                src={vid} 
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/40 dark:bg-black/40 group-hover:bg-transparent transition-colors duration-500 flex items-center justify-center">
                <span className="text-slate-900 dark:text-white opacity-0 group-hover:opacity-100 font-bold tracking-widest uppercase transition-opacity drop-shadow-md">Expand</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Lightbox */}
      <AnimatePresence>
        {hoveredVideo && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-12"
            onClick={() => setHoveredVideo(null)}
          >
            <motion.div 
              layoutId={`video-${hoveredVideo}`}
              className="w-full max-w-7xl aspect-video relative rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <video 
                src={hoveredVideo} 
                autoPlay
                controls
                className="w-full h-full object-contain bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Expanding Bento Grid */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Behind the Scenes
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Experience the memories.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {bentoImages.map((img) => (
            <MagneticImage 
              key={img.id}
              img={img}
              isHovered={hoveredImage === img.id}
              hasHoveredItem={hoveredImage !== null}
              onHoverColor={onHoverColor}
              setHoveredImage={setHoveredImage}
            />
          ))}
        </div>
      </section>

    </div>
  );
}
