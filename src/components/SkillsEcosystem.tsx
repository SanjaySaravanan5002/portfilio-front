"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Server, Shield, Database, Layout } from "lucide-react";

interface SkillNode {
  name: string;
  level: "core" | "inner" | "outer";
  description: string;
  icon: string;
  // Radial placement coefficients (angle in degrees, radius in px)
  angle: number; 
  radius: number;
}

const skillsData: SkillNode[] = [
  // Core Center Nodes
  { name: "JavaScript", level: "core", description: "Primary programming language used for scripting dynamic frontend logic and Express APIs.", icon: "JS", angle: 0, radius: 0 },
  { name: "React", level: "core", description: "Frontend library for building reusable UI components and single-page application states.", icon: "RE", angle: 72, radius: 95 },
  { name: "Node.js", level: "core", description: "Backend runtime environment executing server-side JavaScript applications.", icon: "NO", angle: 144, radius: 95 },
  { name: "MongoDB", level: "core", description: "NoSQL document store used for scaling application structures and JSON records.", icon: "MO", angle: 216, radius: 95 },
  { name: "Flutter", level: "core", description: "Google's UI toolkit for crafting beautiful cross-platform native mobile apps from one codebase.", icon: "FL", angle: 288, radius: 95 },

  // Second Layer (Inner Ring)
  { name: "Express.js", level: "inner", description: "Minimalist web framework for Node.js to route client APIs and parse requests.", icon: "EX", angle: 30, radius: 185 },
  { name: "MySQL", level: "inner", description: "Relational database management system used for structuring transactional schema integrity.", icon: "SQL", angle: 102, radius: 185 },
  { name: "Java", level: "inner", description: "OOP language used for systems programming and foundational object-oriented logic.", icon: "JV", angle: 174, radius: 185 },
  { name: "HTML", level: "inner", description: "Standard semantic markup structured for accessible web rendering.", icon: "HT", angle: 246, radius: 185 },
  { name: "CSS", level: "inner", description: "Styling sheet language used for implementing fluid layout sheets and variables.", icon: "CS", angle: 318, radius: 185 },

  // Third Layer (Outer Ring)
  { name: "Git", level: "outer", description: "Distributed version control system managing code branches, merges, and releases.", icon: "GIT", angle: 15, radius: 265 },
  { name: "REST APIs", level: "outer", description: "Designing scalable architectures with unified standard request methods.", icon: "API", angle: 87, radius: 265 },
  { name: "Web3", level: "outer", description: "Fundamentals of decentralized applications, wallets, and blockchain integrations.", icon: "W3", angle: 159, radius: 265 },
  { name: "Blockchain", level: "outer", description: "Understanding consensus protocols, cryptographic nodes, and Solidity foundations.", icon: "BC", angle: 231, radius: 265 },
  { name: "Business Analytics", level: "outer", description: "CSBS skillset bridging technology constraints with commercial metrics.", icon: "BIZ", angle: 303, radius: 265 },
];

export default function SkillsEcosystem() {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    setIsLargeScreen(window.innerWidth > 1024);
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth > 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Helper to convert polar coordinates to cartesian (X, Y)
  const getCoordinates = (angleDegrees: number, radiusPx: number) => {
    // Offset standard math so 0 degrees starts at top rather than right
    const angleRadians = ((angleDegrees - 90) * Math.PI) / 180;
    const x = Math.round(radiusPx * Math.cos(angleRadians));
    const y = Math.round(radiusPx * Math.sin(angleRadians));
    return { x, y };
  };

  const getLayerColor = (level: "core" | "inner" | "outer") => {
    if (level === "core") return "bg-indigo-500/10 border-indigo-500/40 text-indigo-400";
    if (level === "inner") return "bg-purple-500/10 border-purple-500/40 text-purple-400";
    return "bg-emerald-500/10 border-emerald-500/40 text-emerald-400";
  };

  return (
    <section id="skills" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20 overflow-hidden">
      {/* Aurora Ambient */}
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500">Competencies Map</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            Skills Ecosystem
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto font-light mt-4 text-sm md:text-base leading-relaxed">
            Hover over the skill nodes to inspect specific tech usage. Built around a core stack of full-stack and mobile tools.
          </p>
        </div>

        {/* Responsive Layout wrapper */}
        <div className="flex flex-col lg:flex-row items-center gap-12 justify-center">
          {/* Radial Map (Desktop - Only visible on lg screens) */}
          <div className="hidden lg:flex items-center justify-center w-[580px] h-[580px] relative shrink-0">
            {/* Concentric Circle Orbits */}
            <div className="skills-orbit skills-orbit-1 skills-orbit-active" />
            <div className="skills-orbit skills-orbit-2" />
            <div className="skills-orbit skills-orbit-3" />

            {/* Core Node Center Badge */}
            <div className="absolute z-20 w-16 h-16 rounded-full bg-zinc-950 border border-zinc-800 shadow-[0_0_20px_rgba(99,102,241,0.2)] flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-mono font-bold tracking-tighter text-indigo-400 uppercase leading-none">CORE</span>
              <span className="text-[8px] font-mono text-zinc-500 leading-none mt-1">STACK</span>
            </div>

            {/* Render Nodes */}
            {skillsData.map((skill, idx) => {
              if (skill.name === "JavaScript" && skill.radius === 0) return null; // JavaScript serves as text core description, place on rings
              const { x, y } = getCoordinates(skill.angle, skill.radius);
              const isSelected = selectedSkill?.name === skill.name;
              
              return (
                <div
                  key={idx}
                  className="absolute cursor-pointer group z-20"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    left: "calc(50% - 20px)", // Node width offset
                    top: "calc(50% - 20px)",  // Node height offset
                  }}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onMouseLeave={() => setSelectedSkill(null)}
                >
                  {/* Glowing connector back to center */}
                  {isSelected && (
                    <svg
                      className="absolute pointer-events-none overflow-visible"
                      style={{
                        left: 20,
                        top: 20,
                        transformOrigin: "0 0",
                        transform: `rotate(${skill.angle - 90}deg)`,
                      }}
                      width={skill.radius}
                      height="2"
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2={-skill.radius}
                        y2="0"
                        stroke="rgba(99, 102, 241, 0.4)"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  )}

                  {/* Circle Node Badge */}
                  <motion.div
                    animate={{
                      scale: isSelected ? 1.25 : 1,
                      boxShadow: isSelected 
                        ? `0 0 15px ${skill.level === "core" ? "rgba(99, 102, 241, 0.4)" : skill.level === "inner" ? "rgba(168, 85, 247, 0.4)" : "rgba(16, 185, 129, 0.4)"}` 
                        : "0 0 0px rgba(0,0,0,0)",
                    }}
                    className={`w-10 h-10 rounded-full bg-zinc-950 border flex items-center justify-center font-mono font-bold text-xs transition-all duration-300 ${
                      skill.level === "core" 
                        ? "border-indigo-500/30 text-indigo-400 group-hover:border-indigo-400" 
                        : skill.level === "inner"
                          ? "border-purple-500/30 text-purple-400 group-hover:border-purple-400"
                          : "border-emerald-500/30 text-emerald-400 group-hover:border-emerald-400"
                    }`}
                  >
                    {skill.icon}
                  </motion.div>

                  {/* Hover Floating Skill Name Tag */}
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-zinc-950/90 border border-zinc-800 text-[10px] font-mono px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                    {skill.name}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic Details Explainer (Desktop card or Mobile stack) */}
          <div className="w-full lg:w-96 flex flex-col justify-center min-h-[260px]">
            <AnimatePresence mode="wait">
              {selectedSkill ? (
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-800 bg-zinc-950/40 relative shadow-2xl"
                >
                  <span className={`inline-block px-2 py-0.5 rounded-full border text-[9px] font-mono font-bold uppercase tracking-wider mb-4 ${getLayerColor(selectedSkill.level)}`}>
                    {selectedSkill.level === "core" ? "Core Layer" : selectedSkill.level === "inner" ? "Inner Layer" : "Outer Ecosystem"}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{selectedSkill.name}</h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4">
                    {selectedSkill.description}
                  </p>
                  
                  {/* Meta tag detail based on skill */}
                  <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-xs font-mono text-zinc-500">
                    <span>Integration: Shipped in Apps</span>
                    <span className="text-white">Active Node</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-850 bg-zinc-950/20 text-center flex flex-col items-center justify-center min-h-[260px] select-none"
                >
                  <div className="p-3 rounded-full bg-zinc-900 border border-zinc-800/80 mb-4 text-zinc-500">
                    <Zap className="w-6 h-6 animate-pulse text-indigo-500" />
                  </div>
                  <h4 className="text-base font-bold text-zinc-300 mb-1">Interact with Ecosystem</h4>
                  <p className="text-xs text-zinc-500 font-light max-w-[280px]">
                    {isLargeScreen 
                      ? "Hover over nodes to inspect specific tech descriptions and deployment context."
                      : "Scroll down to tap through the skill inventory grid."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Grid Layout (Mobile/Tablet - Only visible below lg screens) */}
          <div className="lg:hidden w-full grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skillsData.map((skill, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedSkill(selectedSkill?.name === skill.name ? null : skill)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedSkill?.name === skill.name 
                    ? "bg-zinc-900 border-indigo-500/80 shadow-[0_0_15px_rgba(99,102,241,0.15)]" 
                    : "bg-zinc-950/30 border-zinc-900 hover:border-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center font-mono font-bold text-[9px] ${
                    skill.level === "core" 
                      ? "border-indigo-500/30 text-indigo-400" 
                      : skill.level === "inner"
                        ? "border-purple-500/30 text-purple-400"
                        : "border-emerald-500/30 text-emerald-400"
                  }`}>
                    {skill.icon}
                  </span>
                  <span className="text-xs font-bold text-white">{skill.name}</span>
                </div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
                  {skill.level}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
