"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

type Line = { type: "in" | "out"; text: string };

/**
 * Hidden interactions:
 *  - Konami code -> "DNA Evolution Mode" (body class boosts glow/hue) + toast
 *  - Click the hero 10x, or press ` (backtick), or type Konami -> secret terminal
 *  - Terminal commands: help, projects, skills, resume, contact, about, evolve, clear
 */
export default function EasterEggs() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [evolved, setEvolved] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([
    { type: "out", text: "AI COMMAND CENTER v1.0 — type 'help' to begin." },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const konamiIdx = useRef(0);
  const heroClicks = useRef(0);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const activateEvolution = () => {
    setEvolved(true);
    document.body.classList.add("evolution-mode");
    showToast("🧬 DNA EVOLUTION MODE ACTIVATED");
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: string[] = [];
    switch (cmd) {
      case "help":
        out.push(
          "commands: help · about · skills · projects · experience · resume · contact · evolve · clear · exit"
        );
        break;
      case "about":
        out.push("Rohan Borse — Python AI/ML Developer. Navigating to profile…");
        scrollTo("about");
        break;
      case "skills":
        out.push("Loading skill genome…");
        scrollTo("skills");
        break;
      case "projects":
        out.push("Opening project laboratory…");
        scrollTo("projects");
        break;
      case "experience":
        out.push("Tracing career pathway…");
        scrollTo("experience");
        break;
      case "resume":
        out.push("Compiling data cube…");
        scrollTo("resume");
        break;
      case "contact":
        out.push("Opening comms channel…");
        scrollTo("contact");
        break;
      case "evolve":
        out.push("Rewriting the genome…");
        activateEvolution();
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        setTerminalOpen(false);
        return;
      case "":
        break;
      default:
        out.push(`unknown command: ${cmd}. type 'help'.`);
    }
    setLines((prev) => [
      ...prev,
      { type: "in", text: raw },
      ...out.map((t) => ({ type: "out" as const, text: t })),
    ]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // never hijack keys while the user is typing in a field
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      ) {
        return;
      }
      // backtick opens terminal
      if (e.key === "`" && !terminalOpen) {
        e.preventDefault();
        setTerminalOpen(true);
        return;
      }
      // konami tracking (ignore while typing in terminal)
      if (terminalOpen) return;
      const expected = KONAMI[konamiIdx.current];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIdx.current++;
        if (konamiIdx.current === KONAMI.length) {
          konamiIdx.current = 0;
          activateEvolution();
        }
      } else {
        konamiIdx.current = e.key === KONAMI[0] ? 1 : 0;
      }
    };

    const onHeroClick = (e: MouseEvent) => {
      const hero = document.getElementById("hero");
      if (hero && hero.contains(e.target as Node)) {
        heroClicks.current++;
        if (heroClicks.current === 10) {
          heroClicks.current = 0;
          setTerminalOpen(true);
          showToast("🔓 AI COMMAND CENTER UNLOCKED");
        }
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onHeroClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onHeroClick);
    };
  }, [terminalOpen]);

  useEffect(() => {
    if (terminalOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [terminalOpen]);

  return (
    <>
      {/* toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            className="glass glow-border fixed bottom-8 left-1/2 z-[80] -translate-x-1/2 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-widest text-cyan-glow shadow-neon-strong"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* secret terminal */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-void/80 backdrop-blur-sm"
              onClick={() => setTerminalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass glow-border relative z-10 w-full max-w-xl overflow-hidden rounded-xl"
            >
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                <span className="h-3 w-3 rounded-full bg-green-500/70" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-white/40">
                  rohan@ai-core:~
                </span>
              </div>
              <div className="h-72 overflow-y-auto p-4 font-mono text-xs">
                {lines.map((l, i) => (
                  <div
                    key={i}
                    className={l.type === "in" ? "text-cyan-glow" : "text-white/70"}
                  >
                    {l.type === "in" ? "> " : ""}
                    {l.text}
                  </div>
                ))}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    run(input);
                    setInput("");
                  }}
                  className="mt-1 flex items-center gap-2"
                >
                  <span className="text-cyan-glow">{">"}</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-transparent text-white outline-none"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
