"use client";

import { motion } from "framer-motion";
import { Hammer, Zap, Layers, Smartphone, Users, Briefcase } from "lucide-react";

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}

function BenefitCard({ icon, title, desc, delay }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="glass-panel p-6 md:p-8 rounded-xl border border-zinc-850 bg-zinc-950/20 hover:border-zinc-700/80 transition-all duration-300 group"
    >
      <div className="mb-4 inline-flex items-center justify-center p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-indigo-400 group-hover:border-zinc-750 transition-colors">
        {icon}
      </div>
      <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-zinc-400 font-light leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function WhyHireMe() {
  const cards = [
    {
      icon: <Hammer className="w-5 h-5" />,
      title: "Builder Mindset",
      desc: "I enjoy creating complete, self-contained products from original concepts to backend models, database indexing, and final client-side deployments.",
      delay: 0,
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Fast Learner",
      desc: "Quickly adapt to new framework specs and paradigms. Comfortable transitioning between mobile structures like Flutter and web tech like React.",
      delay: 0.1,
    },
    {
      icon: <Layers className="w-5 h-5" />,
      title: "Full Stack Thinking",
      desc: "Understand how frontend state management links into Express routers, CORS controls, database collections, and network payload limits.",
      delay: 0.2,
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Mobile Development",
      desc: "Native cross-platform experience with Flutter, handling SQLite local offline caching queues, and connecting dynamic Firebase database nodes.",
      delay: 0.3,
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Team Collaboration",
      desc: "Acquired real-world experience working in sprints. Confident reading existing codebases, making Git pull requests, and discussing API schemas.",
      delay: 0.4,
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      title: "Business Understanding",
      desc: "CSBS student training. Possess standard business analytics skills, helping align developer execution directly with corporate marketing and product goals.",
      delay: 0.5,
    },
  ];

  return (
    <section id="why-hire" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold font-mono">Value Proposition</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            What I Bring To A Team
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto font-light mt-4 text-sm md:text-base leading-relaxed">
            Bridging technical full-stack capabilities with business metrics and structured team workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <BenefitCard key={idx} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
