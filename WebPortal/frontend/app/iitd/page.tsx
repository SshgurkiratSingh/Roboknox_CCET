import IITDGallery from "./IITDGallery";
import HeroContent from "./HeroContent";
import IITDMembers from "./IITDMembers";

export default function IITDPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60"
          >
            <source src="/IITD/VID-20260227-WA0032.mp4" type="video/mp4" />
          </video>
          {/* Grain & Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950"></div>
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
        </div>

        {/* Hero Content */}
        <HeroContent />
      </section>

      {/* Gallery Section */}
      <section className="relative z-10 bg-slate-50 dark:bg-slate-950">
        <IITDGallery />
      </section>

      {/* Members Section */}
      <section className="relative z-10 bg-slate-50 dark:bg-slate-950 pb-20">
        <IITDMembers />
      </section>

    </main>
  );
}
