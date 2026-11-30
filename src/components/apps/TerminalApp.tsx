"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { autocomplete, runCommand, type Line } from "@/lib/terminal";
import { useDesktop } from "@/stores/desktopStore";
import { playKey } from "@/lib/audio";

const colors: Record<Line["kind"], string> = {
  out: "text-[#d8d5f5]",
  err: "text-[#ff8a8a]",
  accent: "text-[color:var(--accent)]",
  muted: "text-[#8d89ad]",
  matrix: "text-[#5fd18a]",
};

const banner: Line[] = [
  { kind: "accent", text: "ALAE OS terminal v1.0" },
  { kind: "muted", text: "Simulated shell — no real system commands run here. Type 'help' to begin." },
];

export function TerminalApp() {
  const [lines, setLines] = useState<Line[]>(banner);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const { openApp, close } = useDesktop.getState();

  // Scroll only the window body; scrollIntoView could move the page (and the 3D camera).
  useEffect(() => {
    const body = rootRef.current?.parentElement;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const submit = () => {
    const res = runCommand(input);
    const echo: Line = { kind: "muted", text: `visitor@alae-os:~$ ${input}` };
    if (input.trim()) setHistory((h) => [...h, input]);
    setHIdx(-1);
    setInput("");
    if (res.clear) return setLines([]);
    setLines((l) => [...l, echo, ...res.lines]);
    if (res.url) window.open(res.url, "_blank", "noopener,noreferrer");
    if (res.open) setTimeout(() => openApp(res.open!), 250);
    if (res.exit) setTimeout(() => close("terminal"), 300);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    playKey();
    if (e.key === "Enter") return submit();
    if (e.key === "Tab") {
      e.preventDefault();
      return setInput((v) => autocomplete(v));
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      return setLines([]);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (!history.length) return;
      const next = e.key === "ArrowUp" ? (hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1)) : hIdx < 0 ? -1 : hIdx + 1;
      if (next >= history.length || next < 0) {
        setHIdx(-1);
        setInput("");
      } else {
        setHIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div ref={rootRef} className="min-h-full cursor-text bg-[#0c0d18] p-4 font-mono text-[13px] leading-relaxed" onClick={() => inputRef.current?.focus()}>
      <div role="log" aria-live="polite">
        {lines.map((l, i) => (
          <pre key={i} className={`whitespace-pre-wrap break-words ${colors[l.kind]}`}>
            {l.text}
          </pre>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[#5fd18a]">visitor@alae-os</span>
        <span className="shrink-0 text-[#8d89ad]">:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal command"
          className="min-w-0 flex-1 bg-transparent text-[#e1dfff] outline-none"
          style={{ caretColor: "var(--accent)" }}
        />
      </div>
    </div>
  );
}
