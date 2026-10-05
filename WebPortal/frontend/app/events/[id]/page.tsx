import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft, Users, Images as ImageIcon, Trophy } from "lucide-react";
import eventsData from "../../../data/events.json";
import membersData from "../../../data/members.json";

export function generateStaticParams() {
  return eventsData.map((event) => ({
    id: event.id,
  }));
}

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const event = eventsData.find((e) => e.id === resolvedParams.id);
  
  if (!event) {
    notFound();
  }

  // Find all members who participated in this event and sort alphabetically
  const participants = membersData
    .filter((member) => event.participants.includes(member.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-[800px] rounded-full bg-purple-600/10 blur-[150px]"></div>

      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 backdrop-blur-xl pt-24 pb-12 sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6">
          <Link href="/events" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-purple-400 transition-colors mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="mb-4 flex items-center gap-2 text-purple-400 text-sm font-bold uppercase tracking-widest">
                <Calendar className="h-4 w-4" />
                {event.date}
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                {event.title}
              </h1>
              <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-900 border border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <Trophy className="h-4 w-4 text-blue-400" />
                {event.outcome}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Description & Participants */}
          <div className="lg:col-span-1 space-y-12">
            
            {/* Description */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="h-8 w-1 bg-purple-500 rounded-full"></span>
                Event Overview
              </h2>
              <div className="prose prose-invert">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  {event.description}
                </p>
              </div>
            </section>

            {/* Participants Roster */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <Users className="h-6 w-6 text-purple-400" />
                Participants ({participants.length})
              </h2>
              <div className="flex flex-col gap-3">
                {participants.map((member) => (
                  <Link href={`/members/${member.id}`} key={member.id} className="group">
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-3 transition-all hover:border-purple-500/50 hover:bg-slate-100 dark:bg-slate-800">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-slate-700 bg-slate-100 dark:bg-slate-800 group-hover:border-purple-500/50 flex items-center justify-center text-slate-600 dark:text-slate-400 font-bold transition-colors">
                        {member.photo ? (
                          <Image src={member.photo} alt={member.name} fill className="object-cover" />
                        ) : (
                          member.name.charAt(0)
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:text-white">{member.name}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">{member.discipline}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Gallery */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <ImageIcon className="h-6 w-6 text-purple-400" />
              Event Gallery
            </h2>
            
            {/* Videos */}
            {(event as any).videos && (event as any).videos.length > 0 && (
              <div className="grid grid-cols-1 gap-4 mb-8">
                {(event as any).videos.map((vid: string, idx: number) => (
                  <div key={`vid-${idx}`} className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                    <video 
                      src={vid} 
                      controls
                      className="w-full max-h-[70vh] object-contain" 
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Images */}
            {event.images && event.images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {event.images.map((img, idx) => (
                  <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group">
                    <Image 
                      src={img} 
                      alt={`${event.title} photo ${idx + 1}`} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>
            ) : (!(event as any).videos || (event as any).videos.length === 0) ? (
              <div className="flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed border-slate-700 bg-white dark:bg-slate-900/30 text-slate-500">
                <ImageIcon className="h-12 w-12 mb-4 opacity-50" />
                <p>No media available for this event.</p>
              </div>
            ) : null}
          </div>

        </div>
      </div>
    </div>
  );
}
