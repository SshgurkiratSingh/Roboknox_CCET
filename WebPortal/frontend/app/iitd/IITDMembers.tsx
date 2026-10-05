"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import membersData from "../../data/members.json";

// IITD Event participants: mem_001, mem_002, mem_006, mem_007, mem_009, mem_013, mem_014, mem_016
const iitdMemberIds = ["mem_001", "mem_002", "mem_006", "mem_007", "mem_009", "mem_013", "mem_014", "mem_016"];
const iitdMembers = membersData.filter(member => iitdMemberIds.includes(member.id));

export default function IITDMembers() {
  return (
    <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-900">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
        >
          The Team
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
        >
          The engineers, developers, and designers who represented Roboknox at IIT Delhi's Tryst 2026.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {iitdMembers.map((member, index) => (
          <Link href={`/members/${member.id}`} key={member.id} className="group block h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 text-center backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-slate-100 dark:bg-slate-800/80 hover:shadow-xl hover:shadow-blue-900/20 h-full cursor-pointer"
            >
              <div className="relative mb-4 flex h-20 w-20 overflow-hidden items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-2xl font-bold text-slate-600 dark:text-slate-400 group-hover:bg-blue-900/30 group-hover:text-blue-400 transition-colors">
                {member.photo ? (
                  <Image src={member.photo} alt={member.name} fill className="object-cover" />
                ) : (
                  member.name.charAt(0)
                )}
              </div>
              <h3 className="mb-1 text-lg font-bold text-slate-800 dark:text-slate-200">{member.name}</h3>
              <p className="text-xs text-blue-400 font-medium">{member.discipline}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
