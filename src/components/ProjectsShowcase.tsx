"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Shield, Server, Database, Smartphone, ExternalLink, Zap } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  tagline: string;
  desc: string;
  features: string[];
  tech: string[];
  mockupScreens: { title: string; content: string }[];
  archFlow: React.ReactNode;
}

export default function ProjectsShowcase() {
  const [activeProject, setActiveProject] = useState<string>("nesto");
  const [activeTab, setActiveTab] = useState<"features" | "flow" | "screens">("features");

  const projects: ProjectItem[] = [
    {
      id: "nesto",
      title: "Nesto App",
      tag: "Productivity Platform",
      tagline: "High-Performance Notes and Cloud Synchronization.",
      desc: "Nesto is a mobile productivity application designed to make note-taking lightning fast and secure. It offers offline first functionality syncing seamlessly with cloud databases once active online.",
      features: [
        "Interactive markdown note editor with offline caching.",
        "Secure email/password authentication patterns.",
        "Auto-syncing cloud storage pipelines backing up files.",
        "Full CRUD database operations with reactive state syncs."
      ],
      tech: ["Flutter", "Dart", "Firebase", "SQLite", "Node.js", "MongoDB"],
      mockupScreens: [
        { title: "Dashboard", content: "📝 Clean grid organizing categorized notebooks and sticky labels." },
        { title: "Note Editor", content: "✍️ Rich Markdown toolbar supporting live preview toggles." },
        { title: "Sync Status", content: "🔄 Pulses showing dynamic offline-first cloud synchronizations." }
      ],
      archFlow: (
        <div className="flex flex-col gap-4 text-xs font-mono text-zinc-400 p-4 bg-zinc-950/60 rounded-lg border border-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
            <span className="text-indigo-400 font-bold">DEVICE LOCAL</span>
            <span className="text-zinc-600">→</span>
            <span className="text-purple-400 font-bold">API MIDDLEWARE</span>
            <span className="text-zinc-600">→</span>
            <span className="text-emerald-400 font-bold">CLOUD STORAGE</span>
          </div>
          <div className="space-y-1">
            <p className="flex justify-between"><span>1. Write Note</span> <span className="text-zinc-600">UI Controller</span></p>
            <p className="flex justify-between"><span>2. Cache locally</span> <span className="text-indigo-400">SQLite Layer</span></p>
            <p className="flex justify-between"><span>3. Queue background sync</span> <span className="text-zinc-600">WorkManager</span></p>
            <p className="flex justify-between"><span>4. Push to Cloud API</span> <span className="text-purple-400">REST Endpoint</span></p>
            <p className="flex justify-between"><span>5. Save Dynamic JSON</span> <span className="text-emerald-400">MongoDB Atlas</span></p>
          </div>
          <div className="pt-2 border-t border-zinc-900 text-[10px] text-zinc-500">
            *Offline queue retries automatically on socket handshake validation.
          </div>
        </div>
      )
    },
    {
      id: "life",
      title: "Life App",
      tag: "Social Communication Platform",
      tagline: "Secure Socket Channels & Dynamic Media Feed.",
      desc: "Life is a modern communications tool focusing on privacy and zero-lag messaging. It handles active messaging nodes with real-time socket connections and binary file uploads.",
      features: [
        "Instant messaging using secure Socket.io channels.",
        "Dynamic encrypted media uploads (images, audio).",
        "Visual presence trackers checking active client nodes.",
        "Interactive social feed with relational databases."
      ],
      tech: ["Flutter", "Socket.io", "React", "Node.js", "Express", "MongoDB"],
      mockupScreens: [
        { title: "Active Chats", content: "💬 Horizontal contact lists with glowing active status dots." },
        { title: "Direct Message", content: "🔒 Encrypted messaging thread with inline photo cards." },
        { title: "Shared Feed", content: "🖼️ Grid grid scrolling user-uploaded content with dynamic likes." }
      ],
      archFlow: (
        <div className="flex flex-col gap-4 text-xs font-mono text-zinc-400 p-4 bg-zinc-950/60 rounded-lg border border-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
            <span className="text-indigo-400 font-bold font-mono">CLIENT MESSAGE</span>
            <span className="text-zinc-600">→</span>
            <span className="text-purple-400 font-bold font-mono">SOCKET HANDSHAKE</span>
            <span className="text-zinc-600">→</span>
            <span className="text-emerald-400 font-bold font-mono">RELATIONAL DB</span>
          </div>
          <div className="space-y-1">
            <p className="flex justify-between"><span>1. Send Message</span> <span className="text-zinc-600">Socket.emit(&quot;send&quot;)</span></p>
            <p className="flex justify-between"><span>2. Relay to Room</span> <span className="text-purple-400">Node Socket Server</span></p>
            <p className="flex justify-between"><span>3. Broadcast packet</span> <span className="text-zinc-600">Dynamic UI Sync</span></p>
            <p className="flex justify-between"><span>4. Write transaction</span> <span className="text-emerald-400">MongoDB Mongoose</span></p>
            <p className="flex justify-between"><span>5. Save binary URL</span> <span className="text-zinc-600">Cloud Files Storage</span></p>
          </div>
          <div className="pt-2 border-t border-zinc-900 text-[10px] text-zinc-500">
            *Schema leverages Mongo index caching to optimize socket read-times.
          </div>
        </div>
      )
    }
  ];

  const current = projects.find((p) => p.id === activeProject)!;

  return (
    <section id="work" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="mb-4 md:mb-0">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold">Product Engineering</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
              Project Showcase
            </h2>
          </div>

          {/* Project Toggles */}
          <div className="flex gap-2 p-1.5 rounded-lg bg-zinc-950 border border-zinc-900">
            {projects.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setActiveProject(p.id);
                  setActiveTab("features");
                }}
                className={`px-5 py-2 rounded text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                  activeProject === p.id 
                    ? "bg-zinc-900 text-white border border-zinc-800" 
                    : "text-zinc-500 hover:text-zinc-350"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Mockup Simulator (Left Column - 5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-[560px] rounded-[36px] border-[10px] border-zinc-850 bg-black shadow-[0_0_50px_rgba(99,102,241,0.15)] flex flex-col overflow-hidden">
              {/* Speaker Bar */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-850 rounded-b-xl z-30 flex justify-center items-center">
                <div className="w-12 h-1 bg-zinc-700 rounded-full" />
              </div>
              
              {/* Screen Content */}
              <div className="flex-1 bg-zinc-950 flex flex-col justify-between p-6 pt-12 text-zinc-300 font-sans relative">
                {/* Floating particle */}
                <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />

                {/* Status bar */}
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mb-6">
                  <span>9:41 AM</span>
                  <span className="flex gap-1">🔋 5G 📡</span>
                </div>

                {/* App UI Simulation */}
                <div className="flex-1 flex flex-col justify-center text-center">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 mb-2">{current.tag}</span>
                  <h4 className="text-2xl font-bold text-white mb-4">{current.title}</h4>
                  
                  {/* Dynamic mock tabs inside screen */}
                  <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 text-xs min-h-[160px] flex items-center justify-center font-light leading-relaxed">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {activeTab === "features" && (
                          <div className="text-left space-y-1.5">
                            <p className="font-bold text-zinc-200">🚀 Core Features</p>
                            {current.features.slice(0, 3).map((f, i) => (
                              <p key={i} className="flex gap-1.5 text-[11px] text-zinc-400">
                                <span className="text-indigo-400">•</span> {f.slice(0, 42)}...
                              </p>
                            ))}
                          </div>
                        )}
                        {activeTab === "flow" && (
                          <div className="text-left space-y-1.5">
                            <p className="font-bold text-zinc-200">🛠️ Architecture</p>
                            <p className="text-[11px] text-zinc-400 leading-normal">
                              Database syncing built over custom APIs and indexes.
                            </p>
                          </div>
                        )}
                        {activeTab === "screens" && (
                          <div className="space-y-4">
                            {current.mockupScreens.map((s, idx) => (
                              <div key={idx} className="text-left border-l border-zinc-800 pl-2">
                                <p className="font-semibold text-[11px] text-white">{s.title}</p>
                                <p className="text-[10px] text-zinc-500 font-light mt-0.5">{s.content}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="w-24 h-1 bg-zinc-800 mx-auto rounded-full mt-4" />
              </div>
            </div>
          </div>

          {/* Product Details & Tabs (Right Column - 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">{current.tag}</span>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-1 mb-4">{current.title}</h3>
              <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed mb-4">
                {current.tagline}
              </p>
              <p className="text-zinc-500 font-light text-sm md:text-base leading-relaxed">
                {current.desc}
              </p>
            </div>

            {/* Inner Details Toggles */}
            <div className="border-b border-zinc-900 flex gap-6">
              {(["features", "flow", "screens"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-sm font-mono tracking-wider border-b-2 capitalize transition-colors cursor-pointer ${
                    activeTab === tab 
                      ? "border-indigo-500 text-white font-medium" 
                      : "border-transparent text-zinc-500 hover:text-zinc-350"
                  }`}
                >
                  {tab === "features" ? "Product Features" : tab === "flow" ? "Architecture Flow" : "Mobile Screens"}
                </button>
              ))}
            </div>

            {/* Tab content viewer */}
            <div className="min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "features" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {current.features.map((feat, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start p-3 bg-zinc-950/40 rounded border border-zinc-900">
                          <Check className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                          <span className="text-xs text-zinc-300 font-light leading-relaxed">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "flow" && (
                    <div className="space-y-4">
                      {current.archFlow}
                    </div>
                  )}

                  {activeTab === "screens" && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {current.mockupScreens.map((screen, idx) => (
                        <div key={idx} className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-lg">
                          <h5 className="font-bold text-xs text-white mb-2 uppercase font-mono tracking-wide">{screen.title}</h5>
                          <p className="text-xs text-zinc-450 font-light leading-normal">{screen.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Technology Stack Tags */}
            <div className="pt-4 border-t border-zinc-900">
              <h5 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">Core Technology Stack</h5>
              <div className="flex flex-wrap gap-2">
                {current.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-350 hover:text-white hover:border-zinc-700 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
