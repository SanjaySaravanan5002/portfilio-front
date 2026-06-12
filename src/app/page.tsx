"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, LayoutGrid, Cpu, Briefcase, Award, Terminal as TermIcon, Mail, Laptop, Smartphone, Timeline } from "lucide-react";

import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import CurrentlyBuilding from "@/components/CurrentlyBuilding";
import AboutTimeline from "@/components/AboutTimeline";
import Experience from "@/components/Experience";
import SkillsEcosystem from "@/components/SkillsEcosystem";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ProblemSolvingLab from "@/components/ProblemSolvingLab";
import CertificationVault from "@/components/CertificationVault";
import WhyHireMe from "@/components/WhyHireMe";
import Terminal from "@/components/Terminal";
import Contact from "@/components/Contact";

interface LauncherCard {
  id: string;
  title: string;
  category: string;
  desc: string;
  color: string;
  icon: React.ReactNode;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("home");

  const launcherCards: LauncherCard[] = [
    {
      id: "metrics",
      title: "Core Metrics",
      category: "Academics & Stats",
      desc: "CGPA (6.5/10), problem solving totals, technologies count, and shipped code benchmarks.",
      color: "hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.1)]",
      icon: <Award className="w-5 h-5 text-amber-500" />
    },
    {
      id: "timeline",
      title: "Career Timeline",
      category: "Narrative Path",
      desc: "Chronological tracker charting educational landmarks, mobile app projects, and industry internship milestones.",
      color: "hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.1)]",
      icon: <Laptop className="w-5 h-5 text-indigo-400" />
    },
    {
      id: "experience",
      title: "Internship Case Study",
      category: "Work Experience",
      desc: "Details from B.Tech CSBS MERN Stack internship. MVC server routers, models, and SVG request diagrams.",
      color: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]",
      icon: <Briefcase className="w-5 h-5 text-emerald-400" />
    },
    {
      id: "skills",
      title: "Skills Ecosystem",
      category: "Technologies Cosmos",
      desc: "Futuristic concentric radial orbits detailing core stacks, inner supports, and Web3/Blockchain layers.",
      color: "hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]",
      icon: <Cpu className="w-5 h-5 text-purple-400" />
    },
    {
      id: "work",
      title: "Projects Showcase",
      category: "Mobile Native",
      desc: "Explore Nesto App and Life App features, database relations schemas, and custom phone layout simulators.",
      color: "hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.1)]",
      icon: <Smartphone className="w-5 h-5 text-pink-400" />
    },
    {
      id: "lab",
      title: "Problem Solving Lab",
      category: "Data Structures",
      desc: "Interactive algorithmic laboratory featuring commit calendars and mathematical growth line trend charts.",
      color: "hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]",
      icon: <Code2Icon className="w-5 h-5 text-blue-400" />
    },
    {
      id: "certifications",
      title: "Certification Vault",
      category: "Credentials",
      desc: "Verified skill blocks and collectible flipping certificate cards for SQL, Udemy Python, and Algotutor.",
      color: "hover:border-teal-500/50 hover:shadow-[0_0_20px_rgba(20,184,166,0.1)]",
      icon: <Award className="w-5 h-5 text-teal-400" />
    },
    {
      id: "shell",
      title: "Developer Shell",
      category: "Retro CLI Terminal",
      desc: "Live browser-embedded interactive command emulator responding to whoami, skills, education, and clear.",
      color: "hover:border-zinc-500/50 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]",
      icon: <TermIcon className="w-5 h-5 text-zinc-400" />
    },
    {
      id: "contact",
      title: "Let's Connect",
      category: "Communication",
      desc: "Glassmorphism form to dispatch secure transmissions and check email or LinkedIn handles.",
      color: "hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)]",
      icon: <Mail className="w-5 h-5 text-red-400" />
    }
  ];

  return (
    <div className="bg-obsidian min-h-screen text-foreground relative flex flex-col">
      {/* Sticky Header Navigation */}
      <header className="sticky top-0 z-50 w-full glass-panel border-b border-zinc-900/85 px-4 md:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand / Back to Dashboard Link */}
          {activeTab === "home" ? (
            <a href="#" className="font-mono text-sm font-bold tracking-wider text-white flex items-center gap-1.5 select-none">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span>SANJEETH.J</span>
            </a>
          ) : (
            <button
              onClick={() => setActiveTab("home")}
              className="font-mono text-xs font-semibold tracking-wider text-indigo-400 flex items-center gap-2 hover:text-indigo-300 transition-colors cursor-pointer select-none"
            >
              <ArrowLeft className="w-4 h-4" /> BACK TO DASHBOARD
            </button>
          )}

          {/* Nav Links (Tab State modifiers) */}
          <nav className="hidden md:flex items-center gap-5 text-xs font-mono text-zinc-500">
            <button
              onClick={() => setActiveTab("home")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "home" ? "text-white font-semibold" : ""}`}
            >
              Hub
            </button>
            <span className="text-zinc-800">/</span>
            <button
              onClick={() => setActiveTab("metrics")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "metrics" ? "text-white font-semibold" : ""}`}
            >
              Metrics
            </button>
            <button
              onClick={() => setActiveTab("timeline")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "timeline" ? "text-white font-semibold" : ""}`}
            >
              Timeline
            </button>
            <button
              onClick={() => setActiveTab("experience")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "experience" ? "text-white font-semibold" : ""}`}
            >
              Internship
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "skills" ? "text-white font-semibold" : ""}`}
            >
              Skills
            </button>
            <button
              onClick={() => setActiveTab("work")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "work" ? "text-white font-semibold" : ""}`}
            >
              Work
            </button>
            <button
              onClick={() => setActiveTab("lab")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "lab" ? "text-white font-semibold" : ""}`}
            >
              Lab
            </button>
            <button
              onClick={() => setActiveTab("certifications")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "certifications" ? "text-white font-semibold" : ""}`}
            >
              Certificates
            </button>
            <button
              onClick={() => setActiveTab("shell")}
              className={`hover:text-white transition-colors cursor-pointer ${activeTab === "shell" ? "text-white font-semibold" : ""}`}
            >
              Shell
            </button>
          </nav>

          {/* Connect CTA */}
          <button
            onClick={() => setActiveTab("contact")}
            className="px-4 py-2 rounded-md bg-white text-black hover:bg-zinc-200 transition-colors text-xs font-mono font-medium shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer"
          >
            Let&apos;s Connect
          </button>
        </div>
      </header>

      {/* Main SPA Container */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === "home" ? (
            <motion.div
              key="home-deck"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col"
            >
              {/* Landing Hero */}
              <Hero onNavigate={setActiveTab} />
              
              {/* Highlight Dashboard Grid */}
              <section className="bg-obsidian border-t border-zinc-900 py-24 px-4 md:px-8 z-20">
                <div className="max-w-6xl mx-auto">
                  <div className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold flex items-center justify-center md:justify-start gap-1">
                        <LayoutGrid className="w-3.5 h-3.5" /> Operations Panel
                      </span>
                      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
                        Launch Dashboard
                      </h2>
                    </div>
                    <p className="text-zinc-400 max-w-sm font-light text-xs md:text-sm mt-3 md:mt-0 leading-relaxed">
                      Select any feature deck below to expand a full focused window mapping development paths.
                    </p>
                  </div>

                  {/* 3x3 Card deck */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {launcherCards.map((card) => (
                      <div
                        key={card.id}
                        onClick={() => {
                          setActiveTab(card.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`glass-panel p-6 rounded-xl border border-zinc-850 bg-zinc-950/25 transition-all duration-300 cursor-pointer ${card.color} group`}
                      >
                        <div className="mb-4 inline-flex items-center justify-center p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-white transition-colors">
                          {card.icon}
                        </div>
                        <span className="block text-[10px] font-mono uppercase text-zinc-500 tracking-wider mb-0.5">{card.category}</span>
                        <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-1">
                          {card.title} <span className="text-xs font-normal text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                        </h4>
                        <p className="text-xs text-zinc-400 font-light leading-relaxed">{card.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Continuous Learning learning panel display */}
                  <div className="mt-16">
                    <CurrentlyBuilding />
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col relative"
            >
              {/* Floating Return Button inside active view */}
              <div className="max-w-6xl mx-auto w-full px-4 md:px-8 pt-8">
                <button
                  onClick={() => {
                    setActiveTab("home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Hub
                </button>
              </div>

              {/* Render Focused Active Component */}
              <div className="flex-1">
                {activeTab === "metrics" && <Metrics />}
                {activeTab === "timeline" && <AboutTimeline />}
                {activeTab === "experience" && <Experience />}
                {activeTab === "skills" && <SkillsEcosystem />}
                {activeTab === "work" && <ProjectsShowcase />}
                {activeTab === "lab" && <ProblemSolvingLab />}
                {activeTab === "certifications" && <CertificationVault />}
                {activeTab === "shell" && <Terminal />}
                {activeTab === "contact" && <Contact />}
              </div>

              {/* Standard Why Hire component rendered below sub-modules as unified closure */}
              {activeTab !== "contact" && <WhyHireMe />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Custom code icon helper to avoid missing imports
function Code2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  );
}
