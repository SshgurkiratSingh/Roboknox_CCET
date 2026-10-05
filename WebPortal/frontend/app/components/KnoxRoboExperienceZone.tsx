"use client";

import { useState, useRef, useEffect } from "react";
import { Download, Play, ChevronLeft, ChevronRight } from "lucide-react";
import * as htmlToImage from "html-to-image";

type Overlay = {
  id: string;
  type: 'badge' | 'caption' | 'title' | 'stamp';
  text: string;
  className: string; 
};

const MEDIA = [
  { 
    id: "m1", 
    type: "video",
    src: "/IITD/VID-20260301-WA0047.mp4", 
    overlays: [
      { id: "o1", type: "badge", text: "[STREET TEST // CLEAR]", className: "top-[12%] left-[5%] -rotate-6" },
      { id: "o2", type: "caption", text: "They packed soldering irons and wire strippers. We packed sunglasses and good vibes.", className: "top-[20%] left-[5%] right-[5%] text-left" },
      { id: "o3", type: "stamp", text: "09:00 HRS", className: "top-[32%] left-[5%]" }
    ]
  },
  { 
    id: "m2", 
    type: "image",
    src: "/IITD/IMG-20260227-WA0067.jpg", 
    overlays: [
      { id: "o1", type: "title", text: "INFILTRATION SUCCESSFUL", className: "top-[10%] left-[5%] right-[5%] text-center bg-black/80 backdrop-blur-sm p-4 rotate-2 border-y border-red-500" },
      { id: "o2", type: "caption", text: "They still think we're a real robotics team.", className: "top-[25%] left-[5%] right-[5%] text-center text-sm font-bold" },
      { id: "o3", type: "badge", text: "TARGET AQUIRED", className: "top-[85%] right-[5%] -rotate-6" }
    ]
  },
  { 
    id: "m3", 
    type: "video",
    src: "/IITD/VID-20260301-WA0055.mp4", 
    overlays: [
      { id: "o1", type: "title", text: "OMNI-CHILL", className: "top-[40%] left-[10%] -rotate-3 text-5xl" },
      { id: "o2", type: "stamp", text: "11:30 HRS // OAT LAWN", className: "top-[30%] left-[10%]" },
      { id: "o3", type: "caption", text: "The fake club is debugging a Null Pointer Exception. We're debugging our latte order.", className: "top-[52%] left-[10%] w-[80%] text-left bg-white/50 dark:bg-black/50 p-2 rounded" }
    ]
  },
  { 
    id: "m4", 
    type: "image",
    src: "/IITD/IMG-20260228-WA0032.jpg", 
    overlays: [
      { id: "o1", type: "badge", text: "COMMAND CENTER", className: "top-[15%] left-[50%] -translate-x-1/2" },
      { id: "o2", type: "caption", text: "Securing 1st place in competitive napping at the OAT.", className: "top-[25%] left-[5%] right-[5%] text-center font-bold text-xl bg-black/70 p-3 rounded-lg" },
    ]
  },
  { 
    id: "m5", 
    type: "video",
    src: "/IITD/VID-20260301-WA0111.mp4", 
    overlays: [
      { id: "o1", type: "title", text: "IRL SOCCER?", className: "top-[15%] left-[50%] -translate-x-1/2 rotate-[5deg] text-5xl" },
      { id: "o2", type: "caption", text: "The tryhards are losing sleep over dropping battery voltages.", className: "bottom-[45%] left-[5%] right-[5%] text-center bg-red-900/90 p-3 rounded-lg border-2 border-red-500 shadow-xl" },
      { id: "o3", type: "stamp", text: "15:00 HRS // IITD", className: "bottom-[35%] left-[50%] -translate-x-1/2" }
    ]
  },
  { 
    id: "m6", 
    type: "image",
    src: "/IITD/IMG-20260301-WA0019.jpg", 
    overlays: [
      { id: "o1", type: "stamp", text: "MISSION ACCOMPLISHED", className: "top-[15%] left-[50%] -translate-x-1/2 scale-125" },
      { id: "o2", type: "caption", text: "Our robot didn't break down. It's just 'taking a tactical pause'. Much like us.", className: "top-[30%] left-[5%] right-[5%] text-center text-xl font-bold bg-black/80 p-4 rounded-xl border border-red-500/50" },
    ]
  },
  { 
    id: "m7", 
    type: "video",
    src: "/IITD/VID-20260803-WA0051.mp4", 
    overlays: [
      { id: "o1", type: "title", text: "KINEMATICS?", className: "top-[15%] left-[5%] -rotate-6 text-4xl" },
      { id: "o2", type: "caption", text: "They spent 3 months coding kinematics for their Omni Base. We spent 3 hours perfecting our Omni-Chill.", className: "top-[25%] left-[5%] right-[5%] text-left text-lg bg-black/60 p-3 rounded border-l-4 border-red-500" },
      { id: "o3", type: "badge", text: "OMNI BASE FLEX", className: "bottom-[40%] right-[5%] rotate-3" }
    ]
  },
];

export function KnoxRoboExperienceZone({ onClose }: { onClose?: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isPreparingDownload, setIsPreparingDownload] = useState(false);
  
  const activeMedia = MEDIA[activeIndex];
  const storyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const videoCanvasRef = useRef<HTMLCanvasElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (activeMedia.type === 'video') {
      if (videoRef.current && bgVideoRef.current) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        bgVideoRef.current.play().catch(() => {});
      }
    } else {
      setIsPlaying(false);
    }
  }, [activeIndex, activeMedia.type]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeMedia.type === 'video' && videoRef.current && bgVideoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        bgVideoRef.current.pause();
      } else {
        videoRef.current.play();
        bgVideoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextMedia = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i + 1) % MEDIA.length);
  };
  
  const prevMedia = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i - 1 + MEDIA.length) % MEDIA.length);
  };

  const captureFrame = async () => {
    if (!storyRef.current) return;
    setIsCapturing(true);

    if (activeMedia.type === 'video' && videoRef.current && videoCanvasRef.current && bgVideoRef.current && bgCanvasRef.current) {
      // Pause video to ensure a stable frame
      videoRef.current.pause();
      bgVideoRef.current.pause();
      setIsPlaying(false);

      // Draw the current video frame to the hidden canvas (main)
      const ctx = videoCanvasRef.current.getContext('2d');
      if (ctx) {
        videoCanvasRef.current.width = videoRef.current.videoWidth;
        videoCanvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
      }
      
      // Draw the current video frame to the hidden canvas (background blur)
      const bgCtx = bgCanvasRef.current.getContext('2d');
      if (bgCtx) {
        bgCanvasRef.current.width = bgVideoRef.current.videoWidth;
        bgCanvasRef.current.height = bgVideoRef.current.videoHeight;
        bgCtx.drawImage(bgVideoRef.current, 0, 0);
      }
    }

    // Switch rendering from <video> to <canvas> for html-to-image
    setIsPreparingDownload(true);

    // Give React and browser a moment to paint the canvas elements
    setTimeout(async () => {
      try {
        const dataUrl = await htmlToImage.toPng(storyRef.current as HTMLElement, {
          quality: 1,
          pixelRatio: 2,
          cacheBust: true,
          skipFonts: true, // sometimes fonts block rendering
        });
        
        const link = document.createElement('a');
        link.download = `knoxrobo-takeover-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error("Failed to export image", err);
      } finally {
        setIsPreparingDownload(false);
        setIsCapturing(false);
      }
    }, 300); // Wait 300ms to ensure canvas and images are fully rendered
  };

  const handleClose = () => {
    if (onClose) onClose();
    else window.history.back();
  };

  const renderOverlay = (overlay: Overlay) => {
    switch(overlay.type) {
      case 'badge':
        return (
          <div key={overlay.id} className={`absolute z-30 ${overlay.className} bg-red-600 text-slate-900 dark:text-white text-xs md:text-sm font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow-2xl border border-red-400 drop-shadow-[0_0_15px_rgba(220,38,38,1)]`}>
            {overlay.text}
          </div>
        );
      case 'caption':
        return (
          <p key={overlay.id} className={`absolute z-30 ${overlay.className} text-slate-900 dark:text-white font-medium text-lg md:text-xl leading-snug drop-shadow-[0_3px_5px_rgba(0,0,0,1)]`}>
            {overlay.text}
          </p>
        );
      case 'title':
        return (
          <h2 key={overlay.id} className={`absolute z-30 ${overlay.className} text-slate-900 dark:text-white font-black uppercase tracking-tighter drop-shadow-[0_4px_10px_rgba(220,38,38,1)]`}>
            {overlay.text}
          </h2>
        );
      case 'stamp':
        return (
          <div key={overlay.id} className={`absolute z-30 ${overlay.className} bg-black/80 text-slate-800 dark:text-slate-200 text-sm font-mono px-4 py-2 rounded-lg border border-white/30 shadow-2xl flex items-center gap-2 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]`}>
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,1)]" />
            {overlay.text}
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center overflow-hidden font-sans pb-16">
      
      {/* Blurred immersive background outside the frame */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        {activeMedia.type === 'video' ? (
          <video 
            src={activeMedia.src}
            className="w-full h-full object-cover blur-3xl scale-125"
            muted
            loop
            playsInline
          />
        ) : (
          <img 
            src={activeMedia.src}
            alt="Background"
            className="w-full h-full object-cover blur-3xl scale-125"
            crossOrigin="anonymous"
          />
        )}
      </div>

      {/* Close button (top right of screen) */}
      <div className="absolute top-6 right-6 z-50">
        <button onClick={handleClose} className="w-12 h-12 bg-white/50 dark:bg-black/50 hover:bg-red-600/80 rounded-full flex items-center justify-center text-slate-900 dark:text-white backdrop-blur-md transition-all border border-white/30 hover:border-red-500/50 shadow-2xl">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      {/* Left/Right Screen Navigation (Desktop) */}
      <div className="hidden md:flex absolute inset-y-0 left-10 items-center z-40">
        <button onClick={prevMedia} className="w-14 h-14 bg-white/50 dark:bg-black/50 hover:bg-red-600/80 rounded-full flex items-center justify-center text-slate-900 dark:text-white backdrop-blur-md transition-all border border-white/30 hover:border-red-500/50 shadow-2xl">
          <ChevronLeft className="w-8 h-8 -ml-1" />
        </button>
      </div>
      <div className="hidden md:flex absolute inset-y-0 right-10 items-center z-40">
        <button onClick={nextMedia} className="w-14 h-14 bg-white/50 dark:bg-black/50 hover:bg-red-600/80 rounded-full flex items-center justify-center text-slate-900 dark:text-white backdrop-blur-md transition-all border border-white/30 hover:border-red-500/50 shadow-2xl">
          <ChevronRight className="w-8 h-8 ml-1" />
        </button>
      </div>

      {/* The Story Container (The exact DOM node that will be exported) */}
      <div 
        ref={storyRef}
        className="relative z-10 w-full max-w-[400px] aspect-[9/16] h-[80vh] bg-black rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(220,38,38,0.2)] border-2 border-slate-200 dark:border-slate-800"
      >
        
        {/* INNER BLURRED BACKGROUND (Ensures no black bars when exporting) */}
        <div className="absolute inset-0 z-0 opacity-60">
          {activeMedia.type === 'video' ? (
            !isPreparingDownload ? (
              <video 
                ref={bgVideoRef}
                src={activeMedia.src}
                className="w-full h-full object-cover blur-2xl scale-110"
                muted
                loop
                playsInline
                crossOrigin="anonymous"
              />
            ) : (
              <canvas 
                ref={bgCanvasRef}
                className="w-full h-full object-cover blur-2xl scale-110"
              />
            )
          ) : (
            <img 
              src={activeMedia.src}
              alt="Blurred Background"
              className="w-full h-full object-cover blur-2xl scale-110"
              crossOrigin="anonymous"
            />
          )}
        </div>

        {/* MAIN VISIBLE MEDIA (object-contain so it doesn't get cut off) */}
        {activeMedia.type === 'video' ? (
          !isPreparingDownload ? (
            <video 
              ref={videoRef}
              src={activeMedia.src}
              className="absolute inset-0 w-full h-full object-contain z-10"
              onEnded={() => setIsPlaying(false)}
              playsInline
              controls={false}
              crossOrigin="anonymous"
            />
          ) : (
            <canvas 
              ref={videoCanvasRef} 
              className="absolute inset-0 w-full h-full object-contain z-10"
            />
          )
        ) : (
          <img 
            src={activeMedia.src}
            alt="Experience Image"
            className="absolute inset-0 w-full h-full object-contain z-10"
            crossOrigin="anonymous"
          />
        )}
        
        {/* Subtle Edge Gradients for better text readability */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none mix-blend-overlay" />

        {/* Tappable Navigation Zones (Mobile/Inline) */}
        <div className="absolute inset-0 flex z-30">
          <div className="w-1/3 h-full cursor-pointer" onClick={prevMedia} />
          <div className="w-1/3 h-full cursor-pointer" onClick={activeMedia.type === 'video' ? togglePlay : nextMedia} />
          <div className="w-1/3 h-full cursor-pointer" onClick={nextMedia} />
        </div>

        {/* Top left fixed branding logo */}
        <div className="absolute top-6 left-6 z-40 flex items-center gap-2 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
           <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,1)]" />
           <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-slate-900 dark:text-white">KNOXROBO</h2>
        </div>

        {/* Middle: Pause Icon (if paused video) */}
        {activeMedia.type === 'video' && !isPlaying && !isPreparingDownload && !isCapturing && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 z-40 bg-red-600/60 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 dark:text-white border border-red-500/50 shadow-[0_0_30px_rgba(220,38,38,0.5)] pointer-events-none">
            <Play className="h-12 w-12 ml-2 drop-shadow-md" />
          </div>
        )}

        {/* DYNAMIC CREATIVE OVERLAYS (Rendered on top of everything) */}
        {(activeMedia.overlays as Overlay[]).map(renderOverlay)}
        
      </div>

      {/* External Action Button (Not included in the downloaded image) */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-50 w-full px-6 flex justify-center pointer-events-none">
        <button 
          onClick={captureFrame}
          disabled={isCapturing}
          className="pointer-events-auto flex items-center justify-center gap-3 w-full max-w-[350px] bg-red-700 hover:bg-red-600 text-slate-900 dark:text-white px-8 py-4 rounded-xl font-extrabold uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(220,38,38,0.6)] hover:shadow-[0_0_60px_rgba(220,38,38,0.8)] hover:scale-105 active:scale-95 disabled:opacity-50 border border-red-500"
        >
          <Download className="h-5 w-5" />
          <span>{isCapturing ? "Exporting Data..." : "Export Takeover Data"}</span>
        </button>
      </div>

    </div>
  );
}
