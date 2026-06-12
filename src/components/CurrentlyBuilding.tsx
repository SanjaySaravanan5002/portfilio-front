"use client";

import { motion } from "framer-motion";
import { GitBranch, Server, Layers, HelpCircle, Code, Shield } from "lucide-react";

interface BuildingCardProps {
  title: string;
  tag: string;
  icon: React.ReactNode;
  progress: number;
  tasks: string[];
  currentColor: string;
  delay: number;
}

function BuildingCard({ title, tag, icon, progress, tasks, currentColor, delay }: BuildingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-800/80 bg-zinc-950/30 relative overflow-hidden group"
    >
      {/* Pulse dot indicating active project */}
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: currentColor }}></span>
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: currentColor }}></span>
        </span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Active</span>
      </div>

      <div className="mb-4 inline-flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
          {icon}
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400">{tag}</span>
          <h4 className="text-xl font-bold text-white mt-0.5">{title}</h4>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs font-mono mb-1.5">
          <span className="text-zinc-500">Development Milestones</span>
          <span className="text-zinc-300" style={{ color: currentColor }}>{progress}%</span>
        </div>
        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800/30">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ backgroundColor: currentColor }}
          />
        </div>
      </div>

      {/* Checklists */}
      <div className="space-y-3">
        <h5 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2 flex items-center gap-1.5">
          <GitBranch className="w-3.5 h-3.5" /> Working Branches
        </h5>
        {tasks.map((task, idx) => {
          const isDone = task.startsWith("[x]");
          const cleanText = task.replace(/^\[[ x]\]\s*/, "");
          return (
            <div key={idx} className="flex items-start gap-2.5 text-sm">
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                isDone 
                  ? "bg-zinc-900 border-zinc-700 text-indigo-400" 
                  : "border-zinc-800 text-zinc-600"
              } text-[10px] font-bold font-mono`}>
                {isDone ? "✓" : "•"}
              </span>
              <span className={isDone ? "text-zinc-500 line-through font-light" : "text-zinc-300 font-light"}>
                {cleanText}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function CurrentlyBuilding() {
  const cards = [
    {
      title: "MERN Stack Systems",
      tag: "Web Apps & APIs",
      icon: <Server className="w-5 h-5 text-indigo-400" />,
      progress: 85,
      tasks: [
        "[x] Built full-stack authentication templates with JWT & secure httpOnly cookies.",
        "[x] Structured custom MongoDB aggregations for analytics.",
        "[ ] Connecting Socket.io channels for live server notification feeds.",
        "[ ] Implementing automated test suites using Supertest and Jest."
      ],
      currentColor: "#6366f1",
      delay: 0
    },
    {
      title: "Flutter Applications",
      tag: "Mobile Native",
      icon: <Layers className="w-5 h-5 text-purple-400" />,
      progress: 75,
      tasks: [
        "[x] Completed native Flutter custom layouts for grid dashboards.",
        "[x] Integrated local state management via Provider & Riverpod.",
        "[ ] Optimizing local sqlite caching to support offline reads.",
        "[ ] Adding deep links and local push notifications."
      ],
      currentColor: "#a855f7",
      delay: 0.1
    },
    {
      title: "Web3 & Blockchain",
      tag: "Smart Contracts",
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
      progress: 45,
      tasks: [
        "[x] Learned basic Solidity syntax, compiling and deploying with Remix.",
        "[ ] Connecting ethers.js client side web3 providers in React.",
        "[ ] Writing a decentralized local voting app contract.",
        "[ ] Auditing smart contracts for simple re-entrancy issues."
      ],
      currentColor: "#10b981",
      delay: 0.2
    }
  ];

  return (
    <section className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="mb-4 md:mb-0">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-500">Continuous Growth</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
              Currently Building
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md font-light text-sm md:text-base leading-relaxed">
            The roadmap of ongoing engineering efforts. Highlighting active skill expansion in MERN, Flutter, and blockchain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((c, idx) => (
            <BuildingCard key={idx} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
