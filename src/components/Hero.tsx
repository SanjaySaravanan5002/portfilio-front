"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Code, Smartphone, Briefcase, FileText } from "lucide-react";

const rotatingTexts = [
  "Building Web Applications",
  "Crafting Mobile Experiences",
  "Learning Blockchain Technologies",
  "Turning Ideas Into Products"
];

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [textIndex, setTextIndex] = useState(0);

  // Rotating text timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Particles animation logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(60, Math.floor(width / 20));
    let mouse = { x: -1000, y: -1000, radius: 150 };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        
        // Purple / Blue / Zinc colors
        const rand = Math.random();
        if (rand < 0.4) this.color = "rgba(99, 102, 241, 0.4)"; // Indigo
        else if (rand < 0.7) this.color = "rgba(168, 85, 247, 0.4)"; // Purple
        else this.color = "rgba(244, 244, 246, 0.2)"; // Zinc
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce walls
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse reactive force (attraction / repulsion)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw links between nearby particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(ctx);

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-obsidian py-20 px-4 md:px-8">
      {/* Interactive Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none z-0" />

      {/* Aurora Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[600px] md:h-[600px] aurora-glow-1 rounded-full pointer-events-none z-0 translate-x-[-50%] translate-y-[-50%]" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] md:w-[700px] md:h-[700px] aurora-glow-2 rounded-full pointer-events-none z-0 translate-x-[50%] translate-y-[50%]" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Professional Profile Image */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6 group cursor-pointer"
        >
          {/* Glowing aura effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
          <img
            src="/sanjeeth.jpg"
            alt="Sanjeeth J"
            className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-2 border-zinc-850 relative z-10 group-hover:border-indigo-500/80 transition-colors duration-300 shadow-2xl"
          />
        </motion.div>

        {/* Logo/Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 px-4 py-1.5 rounded-full glass-panel text-xs md:text-sm font-mono uppercase tracking-widest text-zinc-400 border border-zinc-800 flex items-center gap-2"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Builder First • Student Second
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 filter drop-shadow-sm mb-4"
        >
          SANJEETH J
        </motion.h1>

        {/* Roles/Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-zinc-400 text-xs md:text-sm font-mono mb-8"
        >
          <span className="flex items-center gap-1.5"><Code className="w-3.5 h-3.5 text-indigo-400" /> Full Stack Developer</span>
          <span className="h-4 w-[1px] bg-zinc-850 hidden md:inline"></span>
          <span className="flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5 text-purple-400" /> Mobile App Developer</span>
          <span className="h-4 w-[1px] bg-zinc-850 hidden md:inline"></span>
          <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-blue-400" /> Product Builder</span>
        </motion.div>

        {/* Rotating Animation Text */}
        <div className="h-12 md:h-16 flex items-center justify-center mb-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h3
              key={textIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              {rotatingTexts[textIndex]}
            </motion.h3>
          </AnimatePresence>
        </div>

        {/* Impact Statement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-2xl text-zinc-400 text-lg md:text-xl font-light mb-12 leading-relaxed border-l-2 border-indigo-500/30 pl-4 md:pl-6 text-left"
        >
          &ldquo;CGPA tells one story.<br />
          <span className="text-white font-medium">Projects, internships, and shipped products tell another.</span>&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => onNavigate("work")}
            className="px-8 py-3.5 rounded-lg font-medium text-black bg-white hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Explore My Work
          </button>
          
          <button
            onClick={() => onNavigate("contact")}
            className="px-8 py-3.5 rounded-lg font-medium text-white glass-panel hover:bg-zinc-900 border border-zinc-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            Let&apos;s Connect
          </button>

          <a
            href="https://drive.google.com/file/d/1iLOYXwH0kgKfiAnqDTdvCOdULGqBL7am/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-lg font-medium text-zinc-400 hover:text-white flex items-center justify-center gap-2 transition-colors border border-transparent hover:border-zinc-800 rounded-lg hover:bg-zinc-950/40 shadow-sm"
          >
            <FileText className="w-4 h-4 text-indigo-400" /> View Resume
          </a>
        </motion.div>
      </div>

      {/* Floating Arrow down */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => onNavigate("metrics")}
        className="absolute bottom-8 left-1/2 translate-x-[-50%] text-zinc-500 hover:text-white cursor-pointer z-20"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
