export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-16 w-16 items-center justify-center">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-b-2 border-emerald-400 animate-spin"></div>
          {/* Inner pulsating core */}
          <div className="h-8 w-8 rounded-full bg-emerald-400/20 animate-pulse border border-emerald-400/50"></div>
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}
