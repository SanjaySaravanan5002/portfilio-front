"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Server, Database, Code2, Users, Layers, ShieldCheck, ArrowRight } from "lucide-react";

type ArchNode = "client" | "api" | "db" | null;

export default function Experience() {
  const [hoveredNode, setHoveredNode] = useState<ArchNode>(null);

  const skillsLearned = [
    { name: "API Development", desc: "Crafting structured Express routers, validators, and REST endpoints.", icon: <Code2 className="w-4 h-4" /> },
    { name: "Database Design", desc: "Setting up Mongoose schemas, reference indexing, and aggregates.", icon: <Database className="w-4 h-4" /> },
    { name: "Team Collaboration", desc: "Engaging in daily sprint check-ins, PR code reviews, and Git flows.", icon: <Users className="w-4 h-4" /> },
    { name: "Full Stack Architecture", desc: "Structuring separation of concerns with controllers, services, and models.", icon: <Layers className="w-4 h-4" /> },
    { name: "Real-world Development", desc: "Managing configurations, logging, cors, and environment secrets.", icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <section id="experience" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-medium">Professional Experience</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            Internship Case Study
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl font-light text-sm md:text-base leading-relaxed">
            Deconstructing a 3-month MERN Stack developer internship. Presenting engineering problems tackled and architectural designs shipped.
          </p>
        </div>

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Details (Left Column) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-800/80 bg-zinc-950/20">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-semibold">The Challenge</span>
              <h3 className="text-xl font-bold text-white mt-1.5 mb-3">Problem</h3>
              <p className="text-zinc-400 font-light text-sm md:text-base leading-relaxed">
                Client products lacked a cohesive system to store dynamic user forms and logs. Academic code ran locally without scale or security checks.
                The company needed a performant, modular REST API capable of serving real-time requests, storing logs securely in MongoDB Atlas, and handling CORS requests safely from isolated React client panels.
              </p>
            </div>

            <div className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-800/80 bg-zinc-950/20">
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-semibold font-mono">The Approach</span>
              <h3 className="text-xl font-bold text-white mt-1.5 mb-3">Process</h3>
              <p className="text-zinc-400 font-light text-sm md:text-base leading-relaxed">
                Designed a MVC structured Node.js / Express backend. Configured custom middlewares for token verifications and Express validator pipelines.
                Integrated MongoDB Atlas collections with optimized model relations using Mongoose. Structured client components in React using custom fetch hooks to handle asynchronous UI loading states and database syncs.
              </p>
            </div>

            {/* Skills learned grid */}
            <div>
              <h4 className="text-sm font-mono uppercase tracking-widest text-zinc-500 mb-4">Competencies Mastered</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillsLearned.map((skill, idx) => (
                  <div key={idx} className="flex gap-3 p-4 rounded-lg bg-zinc-950/30 border border-zinc-900/60 hover:border-zinc-800 transition-colors">
                    <div className="text-indigo-400 p-2 h-fit bg-zinc-900/80 rounded border border-zinc-800">
                      {skill.icon}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">{skill.name}</h5>
                      <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">{skill.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Architecture Diagram (Right Column) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-950/40 relative">
              <h4 className="text-base font-bold text-zinc-200 mb-2">Live Application Architecture</h4>
              <p className="text-xs text-zinc-500 font-light mb-6">
                Hover over the nodes in the diagram below to inspect specific implementation details of the request cycle.
              </p>

              {/* Animated SVG Diagram */}
              <div className="w-full flex justify-center py-8">
                <svg width="450" height="240" viewBox="0 0 450 240" className="w-full max-w-[450px]">
                  {/* Glowing Connection Paths */}
                  <g>
                    {/* Path 1: Client to Express API */}
                    <path
                      d="M 90 120 L 220 120"
                      stroke={hoveredNode === "client" || hoveredNode === "api" ? "#6366f1" : "#27272a"}
                      strokeWidth="2"
                      fill="none"
                      className="transition-colors duration-300"
                    />
                    {/* Pulse Circle Client -> API */}
                    <circle r="4" fill="#a855f7" className="z-10">
                      <animateMotion dur="2.5s" repeatCount="indefinite" path="M 90 120 L 220 120" />
                    </circle>

                    {/* Path 2: Express API to Database */}
                    <path
                      d="M 230 120 L 360 120"
                      stroke={hoveredNode === "api" || hoveredNode === "db" ? "#10b981" : "#27272a"}
                      strokeWidth="2"
                      fill="none"
                      className="transition-colors duration-300"
                    />
                    {/* Pulse Circle API -> Database */}
                    <circle r="4" fill="#10b981" className="z-10">
                      <animateMotion dur="2.5s" begin="1.25s" repeatCount="indefinite" path="M 230 120 L 360 120" />
                    </circle>
                  </g>

                  {/* React Client Node */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setHoveredNode("client")}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <circle
                      cx="90"
                      cy="120"
                      r="40"
                      fill="#09090b"
                      stroke={hoveredNode === "client" ? "#6366f1" : "#27272a"}
                      strokeWidth={hoveredNode === "client" ? "3" : "2"}
                      className="transition-all duration-300"
                    />
                    {/* React Icon style */}
                    <path d="M 90 105 A 15 25 30 0 1 90 135" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.6"/>
                    <path d="M 90 105 A 15 25 -30 0 1 90 135" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.6"/>
                    <text x="90" y="115" fill="#f4f4f6" textAnchor="middle" fontSize="10" fontWeight="bold">REACT</text>
                    <text x="90" y="128" fill="#a1a1aa" textAnchor="middle" fontSize="8" fontFamily="monospace">Client UI</text>
                  </g>

                  {/* Node Express API Gateway Node */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setHoveredNode("api")}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect
                      x="190"
                      y="80"
                      width="80"
                      height="80"
                      rx="10"
                      fill="#09090b"
                      stroke={hoveredNode === "api" ? "#a855f7" : "#27272a"}
                      strokeWidth={hoveredNode === "api" ? "3" : "2"}
                      className="transition-all duration-300"
                    />
                    <text x="230" y="115" fill="#f4f4f6" textAnchor="middle" fontSize="10" fontWeight="bold">EXPRESS</text>
                    <text x="230" y="128" fill="#a1a1aa" textAnchor="middle" fontSize="8" fontFamily="monospace">Node REST</text>
                    {/* Small Server icon representation inside */}
                    <rect x="220" y="135" width="20" height="4" rx="1" fill="#27272a"/>
                    <circle cx="223" cy="137" r="0.7" fill="#6366f1"/>
                  </g>

                  {/* MongoDB Database Node */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setHoveredNode("db")}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Database cylinder look */}
                    <path
                      d="M 320 100 C 320 85, 400 85, 400 100 L 400 140 C 400 155, 320 155, 320 140 Z"
                      fill="#09090b"
                      stroke={hoveredNode === "db" ? "#10b981" : "#27272a"}
                      strokeWidth={hoveredNode === "db" ? "3" : "2"}
                      className="transition-all duration-300"
                    />
                    <path d="M 320 100 C 320 112, 400 112, 400 100" stroke={hoveredNode === "db" ? "#10b981" : "#27272a"} strokeWidth="1.5" fill="none"/>
                    <path d="M 320 120 C 320 132, 400 132, 400 120" stroke={hoveredNode === "db" ? "#10b981" : "#27272a"} strokeWidth="1.5" fill="none"/>
                    <text x="360" y="115" fill="#f4f4f6" textAnchor="middle" fontSize="9" fontWeight="bold">MONGODB</text>
                    <text x="360" y="128" fill="#a1a1aa" textAnchor="middle" fontSize="8" fontFamily="monospace">Atlas DB</text>
                  </g>
                </svg>
              </div>

              {/* Dynamic Explainer Textbox */}
              <div className="mt-4 p-4 rounded bg-zinc-950 border border-zinc-900/60 min-h-[105px]">
                {hoveredNode === "client" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h5 className="text-sm font-bold text-indigo-400 flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5" /> React Frontend Layer</h5>
                    <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">
                      Built components utilizing custom React hooks. Fetched server resources dynamically, managed asynchronous validation loaders, and rendered error frameworks for poor network handling.
                    </p>
                  </motion.div>
                )}
                {hoveredNode === "api" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h5 className="text-sm font-bold text-purple-400 flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5" /> Node / Express Server Layer</h5>
                    <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">
                      Authored routers parsing JSON requests. Implemented strict CORS parameters, dotenv secret checks, body validations, and JWT decoding middleware safeguarding secure endpoints.
                    </p>
                  </motion.div>
                )}
                {hoveredNode === "db" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5" /> MongoDB Atlas Database Layer</h5>
                    <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">
                      Configured database models using Mongoose mapping types, schemas, defaults, and custom validation error messaging. Connected with an optimized connection pool for local and cloud syncs.
                    </p>
                  </motion.div>
                )}
                {hoveredNode === null && (
                  <div className="flex flex-col items-center justify-center text-center h-[72px]">
                    <span className="text-xs text-zinc-500 font-mono italic">Hover over the nodes (React, Express, MongoDB) to inspect core details.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Case Study Impact Summary */}
            <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-950/20">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">The Result</span>
              <h4 className="text-base font-bold text-white mt-1.5 mb-2">Metrics Shipped</h4>
              <ul className="space-y-2 text-xs text-zinc-400 font-light">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500">•</span>
                  <span><strong>100%</strong> validation of inbound request payloads using unified schema models.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500">•</span>
                  <span>Reduced configuration drifts by centralizing server parameters in standard `.env` schemas.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500">•</span>
                  <span>Designed lightweight CORS security models supporting rapid local client deployments.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
