"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Calendar, CheckCircle, RotateCcw } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  gradient: string;
  glowColor: string;
}

const certificates: Certificate[] = [
  {
    id: "sql-rack",
    title: "SQL Verification",
    issuer: "SkillRack",
    date: "2024",
    credentialId: "SR-SQL-9812",
    skills: ["Relational Database", "Subqueries", "Table Joins", "Aggregates"],
    gradient: "from-blue-600/20 via-indigo-600/5 to-transparent",
    glowColor: "rgba(59, 130, 246, 0.4)",
  },
  {
    id: "python-udemy",
    title: "Python Programming",
    issuer: "Udemy Academic",
    date: "2023",
    credentialId: "UC-PY-7731",
    skills: ["OOP Paradigms", "File Handlers", "Data Structures", "Algorithms"],
    gradient: "from-amber-600/20 via-yellow-600/5 to-transparent",
    glowColor: "rgba(245, 158, 11, 0.4)",
  },
  {
    id: "webdev-rack",
    title: "Web Development",
    issuer: "SkillRack",
    date: "2024",
    credentialId: "SR-WD-4041",
    skills: ["JavaScript DOM", "HTML5 Semantics", "CSS Layouts", "Event Handlers"],
    gradient: "from-purple-600/20 via-pink-600/5 to-transparent",
    glowColor: "rgba(168, 85, 247, 0.4)",
  },
  {
    id: "algotutor-dev",
    title: "Web Developer Core",
    issuer: "Algotutor Programs",
    date: "2025",
    credentialId: "AT-WD-1092",
    skills: ["React Components", "Node.js Server", "Express API", "NoSQL Schema"],
    gradient: "from-emerald-600/20 via-teal-600/5 to-transparent",
    glowColor: "rgba(16, 185, 129, 0.4)",
  },
];

function CertCard({ cert }: { cert: Certificate }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className="relative w-full h-[280px] cursor-pointer group select-none perspective-[1000px]"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full transform-style-3d relative"
      >
        {/* FRONT OF CARD */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl p-6 flex flex-col justify-between border border-zinc-800 bg-zinc-950/80 backface-hidden shadow-lg overflow-hidden"
          style={{
            boxShadow: `inset 0 0 20px rgba(255, 255, 255, 0.02)`
          }}
        >
          {/* Hologram Overlay gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-50 z-0 pointer-events-none`} />
          
          <div className="relative z-10 flex justify-between items-start">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300">
              <Award className="w-5 h-5 text-indigo-400" />
            </div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Collectible</span>
          </div>

          <div className="relative z-10 my-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">{cert.issuer}</span>
            <h4 className="text-xl font-extrabold text-white mt-1 leading-snug">
              {cert.title}
            </h4>
          </div>

          <div className="relative z-10 flex justify-between items-end pt-4 border-t border-zinc-900">
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>{cert.date}</span>
            </div>
            
            <div className="flex items-center gap-1 text-[10px] font-mono text-indigo-400 font-bold group-hover:underline">
              <span>Flip Card</span>
              <RotateCcw className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* BACK OF CARD */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl p-6 flex flex-col justify-between border border-zinc-800 bg-zinc-950 backface-hidden rotate-y-180 shadow-2xl overflow-hidden"
          style={{
            boxShadow: `0 0 30px ${cert.glowColor}`
          }}
        >
          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
            <h5 className="font-bold text-xs text-zinc-300 uppercase tracking-wider font-mono">Credential ID</h5>
            <span className="font-mono text-[10px] text-zinc-500">{cert.credentialId}</span>
          </div>

          {/* Skills Tested */}
          <div className="flex-1 my-4">
            <p className="text-[10px] font-mono uppercase text-zinc-500 mb-2.5">Skills Verified</p>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 rounded bg-zinc-900 border border-zinc-850 text-[10px] font-mono text-zinc-300">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-900">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Ledger</span>
            </div>
            
            <div className="text-[10px] font-mono text-zinc-500">
              Click to Flip
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function CertificationVault() {
  return (
    <section id="certifications" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold font-mono">Credential Ledger</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            Certification Vault
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto font-light mt-4 text-sm md:text-base leading-relaxed">
            Click cards to flip and inspect verified skills, dates, and credential identifiers.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
