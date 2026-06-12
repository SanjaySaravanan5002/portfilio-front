"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, ShieldAlert } from "lucide-react";
import confetti from "canvas-confetti";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setStatus("error");
            setErrorMsg("Please fill out all required fields.");
            return;
        }

        setStatus("loading");
        setErrorMsg("");

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", subject: "", message: "" });
                // Trigger celebratory confetti blast
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ["#6366f1", "#a855f7", "#3b82f6"]
                });
            } else {
                const errorData = await response.json();
                setStatus("error");
                setErrorMsg(errorData.error || "Something went wrong.");
            }
        } catch (error) {
            setStatus("error");
            setErrorMsg("Failed to send message. Please try again later.");
        }
    };
  const socials = [
    { icon: <Mail className="w-5 h-5" />, label: "Email", href: "mailto:sanjeethj.csbs@gmail.com", user: "sanjeethj.csbs@gmail.com", glow: "hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)]" },
    { icon: <LinkedinIcon className="w-5 h-5" />, label: "LinkedIn", href: "https://linkedin.com", user: "Sanjeeth J", glow: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]" },
    { icon: <GithubIcon className="w-5 h-5" />, label: "GitHub", href: "https://github.com", user: "sanjeeth-dev", glow: "hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]" }
  ];


  return (
    <section id="contact" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      {/* Grid background opacity */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline Column (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold font-mono">Let&apos;s Connect</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-2 leading-[1.15]">
                Let&apos;s Build Something Valuable Together
              </h2>
              <p className="text-zinc-400 font-light mt-4 text-sm md:text-base leading-relaxed">
                Open to full-stack, mobile native engineering roles, and innovative web3 projects. Reach out if you value building and speed.
              </p>
            </div>

            {/* Social Cards */}
            <div className="space-y-4">
              {socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-xl border border-zinc-850 bg-zinc-950/20 transition-all duration-300 ${s.glow}`}
                >
                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-zinc-500">{s.label}</p>
                    <p className="text-sm font-semibold text-white mt-0.5">{s.user}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 rounded-2xl border border-zinc-800/80 bg-zinc-950/20">
              <h3 className="text-xl font-bold text-white mb-6 font-mono flex items-center gap-2">
                <Send className="w-5 h-5 text-indigo-400" /> Send Secure Transmission
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-500 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-950/40 text-white text-sm outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-500 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-950/40 text-white text-sm outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-zinc-500 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Collaboration"
                    className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-950/40 text-white text-sm outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-zinc-500 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Hey Sanjeeth, loved your portfolio. Let's discuss an internship position..."
                    className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-950/40 text-white text-sm outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>

                {/* Status Logs */}
                {status === "error" && (
                  <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-450 text-xs font-mono flex items-start gap-2 leading-relaxed">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {status === "success" && (
                  <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Secure transmission logged! Confetti sent!</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 rounded-lg font-medium text-black bg-white hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:bg-zinc-700 disabled:text-zinc-400"
                >
                  {status === "loading" ? "Transmitting..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Brand Copyright */}
        <div className="mt-24 pt-8 border-t border-zinc-900 text-center text-xs text-zinc-650 font-mono flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Sanjeeth J. Shipped with React & Node.</p>
          <div className="flex gap-4">
            <a href="#metrics" className="hover:text-zinc-400 transition-colors">Metrics</a>
            <span>•</span>
            <a href="#work" className="hover:text-zinc-400 transition-colors">Work</a>
            <span>•</span>
            <a href="#terminal" className="hover:text-zinc-400 transition-colors">Shell</a>
          </div>
        </div>
      </div>
    </section>
  );
}
