"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, Flame, Award, BarChart3, LineChart, Calendar } from "lucide-react";

type ChartType = "consistency" | "growth" | "curve";

export default function ProblemSolvingLab() {
  const [activeChart, setActiveChart] = useState<ChartType>("consistency");

  // Mock contribution grid coordinates for consistency graph (15 columns x 7 rows)
  const [contributionGrid, setContributionGrid] = useState<number[][]>(() =>
    Array.from({ length: 15 }, () => Array.from({ length: 7 }, () => 0))
  );

  useEffect(() => {
    setContributionGrid(
      Array.from({ length: 15 }, () =>
        Array.from({ length: 7 }, () => Math.floor(Math.random() * 4))
      )
    );
  }, []);

  return (
    <section id="problem-solving" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="mb-4 md:mb-0">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold font-mono">Algorithm Practice</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
              Problem Solving Lab
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md font-light text-sm md:text-base leading-relaxed">
            Consistently analyzing data structures and logic complexities. Hard stats backed by daily algorithmic commits.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Chart Viewer (8 columns) */}
          <div className="lg:col-span-8 glass-panel p-6 md:p-8 rounded-xl border border-zinc-800 bg-zinc-950/40 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-400" />
                <h4 className="text-base font-bold text-zinc-200">Interactive Growth Simulator</h4>
              </div>

              {/* Toggles */}
              <div className="flex gap-2 p-1 rounded-md bg-zinc-900 border border-zinc-800">
                {(["consistency", "growth", "curve"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveChart(c)}
                    className={`px-3 py-1.5 rounded text-[11px] font-mono capitalize transition-all cursor-pointer ${
                      activeChart === c 
                        ? "bg-zinc-850 text-white font-semibold" 
                        : "text-zinc-500 hover:text-zinc-350"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Render Selected Chart */}
            <div className="min-h-[220px] flex items-center justify-center py-6">
              {activeChart === "consistency" && (
                <div className="space-y-4 w-full">
                  <p className="text-xs text-zinc-500 font-light font-mono flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Commits heat map (300+ submissions distributed globally)
                  </p>
                  
                  {/* Grid layout */}
                  <div className="flex gap-1 overflow-x-auto pb-2 select-none justify-start md:justify-center">
                    {contributionGrid.map((col, colIdx) => (
                      <div key={colIdx} className="flex flex-col gap-1 shrink-0">
                        {col.map((val, rowIdx) => {
                          const bgColors = [
                            "bg-zinc-900/40 border-zinc-900/80", // 0
                            "bg-indigo-950/40 border-indigo-900/60", // 1
                            "bg-indigo-850/60 border-indigo-700/50", // 2
                            "bg-indigo-500/80 border-indigo-400/80 shadow-[0_0_10px_rgba(99,102,241,0.15)]" // 3
                          ];
                          return (
                            <motion.div
                              key={rowIdx}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.3, delay: (colIdx * 7 + rowIdx) * 0.005 }}
                              className={`w-3 h-3 rounded-sm border ${bgColors[val]} transition-colors duration-300`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-1.5 text-[10px] font-mono text-zinc-500 md:pr-12">
                    <span>Less</span>
                    <span className="w-2.5 h-2.5 rounded bg-zinc-900 border border-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded bg-indigo-950/40" />
                    <span className="w-2.5 h-2.5 rounded bg-indigo-850/60" />
                    <span className="w-2.5 h-2.5 rounded bg-indigo-500" />
                    <span>More</span>
                  </div>
                </div>
              )}

              {activeChart === "growth" && (
                <div className="w-full space-y-4">
                  <p className="text-xs text-zinc-500 font-light font-mono flex items-center gap-1">
                    <LineChart className="w-3.5 h-3.5" /> Growth Trend: Monthly problems solved accumulation
                  </p>
                  
                  {/* SVG Line Chart */}
                  <svg className="w-full h-36 overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25"/>
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#1f1f23" strokeWidth="1"/>
                    <line x1="0" y1="60" x2="500" y2="60" stroke="#18181b" strokeDasharray="3 3" strokeWidth="1"/>
                    
                    {/* Fill Area */}
                    <path
                      d="M 0 110 Q 80 95, 150 75 T 300 35 T 500 10 L 500 120 L 0 120 Z"
                      fill="url(#chartGrad)"
                    />
                    {/* Smooth line */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      d="M 0 110 Q 80 95, 150 75 T 300 35 T 500 10"
                      stroke="#6366f1"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    {/* Glow Node points */}
                    <circle cx="150" cy="75" r="4" fill="#a855f7" className="animate-pulse" />
                    <circle cx="300" cy="35" r="4" fill="#6366f1" className="animate-pulse" />
                    <circle cx="500" cy="10" r="5" fill="#3b82f6" className="animate-pulse" />
                  </svg>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                    <span>Sem 2 (Basics)</span>
                    <span>Sem 3 (OOP/Lists)</span>
                    <span>Sem 4 (Trees/Graphs)</span>
                    <span>Sem 5 (Internship/API)</span>
                  </div>
                </div>
              )}

              {activeChart === "curve" && (
                <div className="w-full space-y-4">
                  <p className="text-xs text-zinc-500 font-light font-mono flex items-center gap-1 font-mono">
                    📈 Complexity Learning Curve (Runtime latency drop vs practices)
                  </p>
                  <svg className="w-full h-36 overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#1f1f23" strokeWidth="1"/>
                    {/* Exponential drop curve */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M 0 15 C 80 15, 120 100, 250 110 T 500 115"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <circle cx="250" cy="110" r="4" fill="#10b981" />
                  </svg>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                    <span>Brute Force (O(N²))</span>
                    <span>Optimized HashMaps (O(N))</span>
                    <span>Binary Dividers (O(log N))</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats Platforms (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Combined Card */}
            <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-950/20 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Combined Count</span>
                <h4 className="text-3xl font-extrabold text-white mt-1">300+ Solved</h4>
              </div>
              <div className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-indigo-400">
                <Code2 className="w-6 h-6 animate-pulse" />
              </div>
            </div>

            {/* LeetCode Panel */}
            <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-950/20 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <h5 className="font-bold text-sm text-zinc-200">LeetCode Stats</h5>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono">
                  Active
                </span>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Easy Practice</span>
                  <span className="text-emerald-400 font-bold">110 / 110</span>
                </div>
                <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[100%]" />
                </div>
                
                <div className="flex justify-between">
                  <span className="text-zinc-500">Medium System</span>
                  <span className="text-amber-400 font-bold">85 / 85</span>
                </div>
                <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full w-[100%]" />
                </div>

                <div className="flex justify-between">
                  <span className="text-zinc-500">Hard Optimization</span>
                  <span className="text-rose-500 font-bold">15 / 15</span>
                </div>
                <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full w-[100%]" />
                </div>
              </div>
            </div>

            {/* SkillRack Panel */}
            <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-950/20 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <h5 className="font-bold text-sm text-zinc-200">SkillRack Stats</h5>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-mono">
                  Verified
                </span>
              </div>
              <div className="space-y-3.5 text-xs font-light text-zinc-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-purple-400" /> CodeTrophy Badges</span>
                  <span className="font-mono text-zinc-200 font-bold">90+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Flame className="w-4 h-4 text-orange-400" /> Consistency Milestones</span>
                  <span className="font-mono text-zinc-200 font-bold">Daily Solves</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
