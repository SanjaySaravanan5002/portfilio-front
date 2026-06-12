"use client";

import { motion } from "framer-motion";
import { School, BookOpen, Laptop, Smartphone, Briefcase, Zap, Star } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const timelineData: TimelineItem[] = [
  {
    year: "2021",
    title: "Completed Higher Secondary Education",
    description: "Built a solid analytical foundation in sciences and mathematics, preparing for high-impact computer systems studies.",
    icon: <School className="w-5 h-5 text-zinc-400" />
  },
  {
    year: "2023",
    title: "Started CSBS at Sri Eshwar College",
    description: "Enrolled in Computer Science and Business Systems (CSBS) to merge technical software engineering with strategic business methodologies.",
    icon: <BookOpen className="w-5 h-5 text-indigo-400" />
  },
  {
    year: "2024",
    title: "Entered Full Stack Development",
    description: "Mastered JavaScript, React, Node.js, Express, and MongoDB. Shifted focus from academic rote learning to building full-stack products.",
    icon: <Laptop className="w-5 h-5 text-emerald-400" />
  },
  {
    year: "2025",
    title: "Built Mobile Applications",
    description: "Adopted Flutter to craft responsive cross-platform mobile apps. Integrated local storage, Firebase, state management, and custom APIs.",
    icon: <Smartphone className="w-5 h-5 text-purple-400" />
  },
  {
    year: "2025",
    title: "Completed Industry Internship",
    description: "Joined a professional environment as a MERN stack intern. Shipped APIs, collaborated in sprint standups, and structured robust server routes.",
    icon: <Briefcase className="w-5 h-5 text-blue-400" />
  },
  {
    year: "Today",
    title: "Building Better Software Every Day",
    description: "Actively studying blockchain/Web3 systems, solving data structure challenges daily, and coding production-grade applications.",
    icon: <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
  },
  {
    year: "Future",
    title: "Software Engineer",
    description: "Seeking a product-driven company where building and fast execution are valued over standard marks.",
    icon: <Star className="w-5 h-5 text-pink-400" />
  }
];

export default function AboutTimeline() {
  return (
    <section id="about" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500">My Narrative</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            Beyond The Resume
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto font-light mt-4 text-sm md:text-base leading-relaxed">
            The timeline of a builder who values shipping software, adapting to new tools, and creating tangible value.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Vertical line in middle (desktop) or left (mobile) */}
          <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-zinc-800" />

          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} className="relative flex flex-col md:flex-row md:justify-between items-start md:items-center mb-16 last:mb-0">
                {/* Dot / Icon */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-[20px] md:-translate-x-[20px] z-30 flex items-center justify-center w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.8)] text-zinc-300">
                  {item.icon}
                </div>

                {/* Timeline Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50, y: 15 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-[calc(100%-48px)] md:w-[44%] ml-12 md:ml-0 ${
                    isEven ? "md:text-right md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="glass-panel p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/20 hover:border-zinc-700/80 transition-colors">
                    <span className="inline-block px-2.5 py-0.5 mb-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono">
                      {item.year}
                    </span>
                    <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-zinc-400 font-light text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
