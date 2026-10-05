import React from "react";
import Link from "next/link";
import { Terminal, Cpu, Activity, Zap } from "lucide-react";
import exercisesData from "../../data/exercises.json";

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Logic": return <Cpu className="h-5 w-5" />;
    case "Protocols": return <Terminal className="h-5 w-5" />;
    case "Signals": return <Activity className="h-5 w-5" />;
    case "Hardware": return <Zap className="h-5 w-5" />;
    default: return <Terminal className="h-5 w-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Logic": return "text-purple-500 bg-purple-500/10 border-purple-500/20";
    case "Protocols": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    case "Signals": return "text-green-500 bg-green-500/10 border-green-500/20";
    case "Hardware": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
    default: return "text-slate-500 bg-slate-500/10 border-slate-500/20";
  }
};

export default function ExercisesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Interactive <span className="text-blue-500">Exercises</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Drop in and play with live simulations. Test your intuition on hardware logic, communication protocols, and signal processing.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercisesData.map((exercise) => (
            <Link key={exercise.id} href={exercise.path} className="group block h-full">
              <div className="h-full bg-white dark:bg-slate-900/50 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                
                {/* Glow effect */}
                <div className="absolute -top-12 -right-12 h-32 w-32 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/10 dark:group-hover:bg-blue-500/20 transition-all duration-500"></div>
                
                <div className="flex items-start justify-between mb-6 relative">
                  <div className={`p-3 rounded-2xl border ${getCategoryColor(exercise.category)}`}>
                    {getCategoryIcon(exercise.category)}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    {exercise.difficulty}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-500 transition-colors relative">
                  {exercise.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 relative">
                  {exercise.description}
                </p>
                
                <div className="flex items-center text-sm font-semibold text-blue-500 group-hover:text-blue-400 transition-colors relative">
                  Launch Simulator &rarr;
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
