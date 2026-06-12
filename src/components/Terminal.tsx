"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, ShieldAlert } from "lucide-react";

interface TerminalLog {
  type: "input" | "output" | "error";
  text: string;
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<TerminalLog[]>([
    { type: "output", text: "Sanjeeth J Shell v1.0.0 (Node/Next.js/React)" },
    { type: "output", text: "Type 'help' to see list of available commands." },
  ]);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll terminal logs to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleCommand = (cmdStr: string) => {
    const trimmedCmd = cmdStr.trim().toLowerCase();
    const newLogs = [...logs, { type: "input" as const, text: `sanjeeth@portfolio:~$ ${cmdStr}` }];

    if (trimmedCmd === "help") {
      newLogs.push({
        type: "output",
        text: "Available commands:\n  help      - Show this instructions directory\n  whoami    - Developer product focus statement\n  skills    - List core programming libraries\n  education - Detailed academic status and college\n  projects  - Show active published code details\n  clear     - Wipe clean the terminal display logs"
      });
    } else if (trimmedCmd === "whoami") {
      newLogs.push({
        type: "output",
        text: "Output:\n  Product-Focused Full Stack & Mobile Developer.\n  Specialize in shipping fast backend routers, database schemas, and native Flutter modules."
      });
    } else if (trimmedCmd === "skills") {
      newLogs.push({
        type: "output",
        text: "Output:\n  🚀 Core:    JavaScript | React | Node.js | MongoDB | Flutter\n  🛠️ Support: Express.js | MySQL | Java | Git | REST APIs | Web3 Fundamentals"
      });
    } else if (trimmedCmd === "education") {
      newLogs.push({
        type: "output",
        text: "Output:\n  🎓 Degree:  B.Tech Computer Science and Business Systems (CSBS)\n  🏫 College: Sri Eshwar College of Engineering\n  📈 CGPA:    6.5 / 10.0 (Up to 5th Semester)"
      });
    } else if (trimmedCmd === "projects") {
      newLogs.push({
        type: "output",
        text: "Output:\n  📱 Nesto App - Productivity notes manager (Flutter + SQLite + Firebase integration)\n  💬 Life App  - Real-time chat messaging stream (Flutter + Node.js + Socket.io + MongoDB)"
      });
    } else if (trimmedCmd === "clear") {
      setLogs([]);
      setInput("");
      return;
    } else if (trimmedCmd === "") {
      // Do nothing
    } else {
      newLogs.push({
        type: "error",
        text: `Command not found: '${trimmedCmd}'. Type 'help' to show valid options.`
      });
    }

    setLogs(newLogs);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
  };

  return (
    <section id="terminal" className="relative bg-obsidian py-24 px-4 md:px-8 border-t border-zinc-900 z-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-semibold font-mono">Interactive Shell</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-1">
            Developer Terminal
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto font-light mt-4 text-sm md:text-base leading-relaxed">
            Query Sanjeeth&apos;s background details directly from this mock browser terminal.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="w-full rounded-xl border border-zinc-800 bg-zinc-950 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Header Bar */}
          <div className="bg-zinc-900/80 px-4 py-3 border-b border-zinc-950 flex items-center justify-between select-none">
            {/* Left Mac Window Dots */}
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            
            {/* Window title */}
            <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-mono">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>sanjeeth_j_terminal.sh</span>
            </div>

            <div className="w-14" /> {/* Spacer */}
          </div>

          {/* Terminal Console Logs */}
          <div className="p-6 min-h-[320px] max-h-[420px] overflow-y-auto font-mono text-xs md:text-sm text-zinc-300 space-y-4">
            {logs.map((log, idx) => {
              if (log.type === "input") {
                return (
                  <div key={idx} className="text-zinc-200">
                    {log.text}
                  </div>
                );
              } else if (log.type === "error") {
                return (
                  <div key={idx} className="text-rose-450 flex items-start gap-1.5 leading-relaxed font-semibold">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{log.text}</span>
                  </div>
                );
              } else {
                return (
                  <div key={idx} className="whitespace-pre-line text-zinc-400 leading-relaxed font-light">
                    {log.text}
                  </div>
                );
              }
            })}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Form */}
          <form onSubmit={handleSubmit} className="border-t border-zinc-900 bg-zinc-950/80 px-6 py-4 flex items-center gap-2">
            <span className="font-mono text-xs md:text-sm text-indigo-400 select-none">sanjeeth@portfolio:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent text-white font-mono text-xs md:text-sm border-none outline-none focus:ring-0 p-0"
              placeholder="type 'whoami' or 'help'..."
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            {/* Fake cursor look if empty input */}
            {input === "" && <span className="terminal-cursor" />}
          </form>
        </div>
      </div>
    </section>
  );
}
