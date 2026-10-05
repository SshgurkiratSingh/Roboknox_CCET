import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Trophy, Calendar } from "lucide-react";
import membersData from "../../../data/members.json";
import eventsData from "../../../data/events.json";

// For Lucide Icons that we replaced with SVGs on the main page, we'll define them here as well
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export async function generateStaticParams() {
  return membersData.map((member) => ({
    id: member.id,
  }));
}

export default async function MemberProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const member = membersData.find((m) => m.id === resolvedParams.id);
  
  if (!member) {
    notFound();
  }

  // Find all events this member participated in
  const memberEvents = eventsData.filter((event) => 
    event.participants && event.participants.includes(member.id)
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-400 transition-colors mb-10"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Roster
        </Link>

        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 backdrop-blur-xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative flex-shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border-4 border-slate-200 dark:border-slate-900 shadow-2xl shadow-purple-900/20 text-5xl font-bold text-slate-500">
            {member.photo ? (
              <Image src={member.photo} alt={member.name} fill className="object-cover" priority />
            ) : (
              member.name.charAt(0)
            )}
          </div>
          
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2">{member.name}</h1>
            <p className="text-xl text-purple-400 mb-6">{member.discipline}</p>
            
            <div className="flex flex-wrap gap-4">
              {member.instagram && (
                <a
                  href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all hover:bg-pink-600 hover:text-slate-900 dark:text-white"
                >
                  <InstagramIcon />
                  <span className="font-medium text-sm">Instagram</span>
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all hover:bg-blue-600 hover:text-slate-900 dark:text-white"
                >
                  <LinkedinIcon />
                  <span className="font-medium text-sm">LinkedIn</span>
                </a>
              )}
              {member.github && (
                <a
                  href={`https://github.com/${member.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all hover:bg-slate-700 hover:text-slate-900 dark:text-white"
                >
                  <GithubIcon />
                  <span className="font-medium text-sm">GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Past Endeavours */}
        <div className="mb-8 flex items-center gap-3">
          <Trophy className="h-8 w-8 text-blue-500" />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Past Endeavours</h2>
        </div>

        {memberEvents.length > 0 ? (
          <div className="space-y-6">
            {memberEvents.map((event) => (
              <div 
                key={event.id}
                className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 hover:bg-slate-100 dark:bg-slate-800/50 hover:border-blue-500/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
                  <h3 className="text-2xl font-bold text-blue-300">{event.title}</h3>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium bg-white dark:bg-slate-900 px-4 py-2 rounded-full w-fit">
                    <Calendar className="h-4 w-4" />
                    {event.date}
                  </div>
                </div>
                
                <div className="inline-block rounded-lg bg-blue-200/30 dark:bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-400 mb-4">
                  {event.outcome}
                </div>
                
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {event.description}
                </p>

                {event.images && event.images.length > 0 && (
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {event.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/50">
                        <Image src={img} alt={`${event.title} photo ${idx + 1}`} fill className="object-cover hover:scale-110 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 border-dashed rounded-2xl p-12 text-center">
            <p className="text-slate-600 dark:text-slate-400 text-lg">No competitive milestones recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
