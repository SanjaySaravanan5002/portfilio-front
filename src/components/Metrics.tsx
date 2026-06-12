"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, CheckCircle, Smartphone, Code2, Cpu } from "lucide-react";

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtext: string;
  glowColor: string;
  delay: number;
}

function MetricCard({ icon, title, value, subtext, glowColor, delay }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-6 md:p-8 glass-panel-glow group cursor-default"
    >
      {/* Glow effect on hover */}
      <div 
        className={`absolute -right-10 -top-10 w-24 h-24 rounded-full blur-[40px] opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
        style={{ backgroundColor: glowColor }}
      />
      
      {/* Icon */}
      <div className="mb-4 inline-flex items-center justify-center p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 group-hover:text-white group-hover:border-zinc-700 transition-colors">
        {icon}
      </div>
      
      {/* Metric details */}
      <p className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2 group-hover:scale-[1.02] origin-left transition-transform duration-300">
        {value}
      </h3>
      <p className="text-sm text-zinc-400 font-light leading-relaxed">{subtext}</p>
    </motion.div>
  );
}

export default function Metrics() {
  const metrics = [
    {
      icon: <GraduationCap className="w-5 h-5 text-amber-500" />,
      title: "Academic Journey",
      value: "6.5 / 10 CGPA",
      subtext: "CSBS (Up to Semester 5). Prioritizing hands-on delivery and shipping products over theoretical marks.",
      glowColor: "#f59e0b",
      delay: 0,
    },
    {
      icon: <Award className="w-5 h-5 text-indigo-400" />,
      title: "Problem Solving",
      value: "300+ Problems",
      subtext: "Consistent algorithmic practice across LeetCode & SkillRack, strengthening logical and runtime optimization skills.",
      glowColor: "#6366f1",
      delay: 0.1,
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
      title: "Practical Development",
      value: "MERN Stack Internship",
      subtext: "Completed full-stack industry internship. Authored backend Express REST APIs and designed React components.",
      glowColor: "#10b981",
      delay: 0.2,
    },
    {
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      title: "Mobile Development",
      value: "Flutter Applications",
      subtext: "Crafted robust cross-platform mobile experiences with Flutter, including CRUD features and custom device flows.",
      glowColor: "#a855f7",
      delay: 0.3,
    },
    {
      icon: <Cpu className="w-5 h-5 text-blue-400" />,
      title: "Technologies",
      value: "10+ Modern Tech",
      subtext: "Proficient in React, Node, Express, MongoDB, Flutter, Firebase, Web3 fundamentals, SQL, Java, and analytics.",
      glowColor: "#3b82f6",
      delay: 0.4,
    },
    {
      icon: <Code2 className="w-5 h-5 text-pink-400" />,
      title: "Projects",
      value: "Production-Ready",
      subtext: "Shipped functional apps (Nesto, Life) utilizing authentication, cloud database synchronizations, and web sockets.",
      glowColor: "#ec4899",
      delay: 0.5,
    },
  ];

  return (
    <section id="metrics" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="mb-4 md:mb-0">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-500">Developer Profile</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
              Core Metrics
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md font-light text-sm md:text-base leading-relaxed">
            Measuring competency through actual execution. Shipped code, solved issues, and active products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((m, idx) => (
            <MetricCard key={idx} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
