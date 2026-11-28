"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { profile } from "@/content/profile";

type Tone = "fg" | "dim" | "green" | "yellow" | "cyan" | "red";
type Line = { text: string; tone?: Tone; href?: string };
type Command = { help: string; panel?: string; run: () => Line[] };

const toneClass: Record<Tone, string> = {
  fg: "text-fg",
  dim: "text-dim",
  green: "text-green",
  yellow: "text-yellow",
  cyan: "text-cyan",
  red: "text-red",
};

const PROMPT = "nadir@about-me:~$";

const commands: Record<string, Command> = {
  help: {
    help: "список команд",
    run: () => [
      { text: "Доступные команды:", tone: "yellow" },
      ...Object.entries(commands).map(([name, c]) => ({ text: `  ${name.padEnd(12)}${c.help}` })),
    ],
  },
  whoami: {
    help: "кто я",
    panel: "whoami",
    run: () => [{ text: profile.name, tone: "green" }, { text: profile.headline }],
  },
  projects: {
    help: "проекты",
    panel: "careerbond",
    run: () => [
      { text: `${profile.mainProject.name}  — ${profile.mainProject.kind.toLowerCase()}`, tone: "green" },
      ...profile.aiProjects.items.map((p) => ({ text: `${p.name}  — ${p.kind.toLowerCase()}` })),
      { text: `${profile.petProject.name}  — ${profile.petProject.kind.toLowerCase()}` },
    ],
  },
  ai: {
    help: "как я работаю с Claude Code",
    panel: "ai-work",
    run: () => [{ text: profile.aiProjects.intro }],
  },
  experience: {
    help: "стажировки",
    panel: "experience",
    run: () => profile.experience.map((e) => ({ text: `${e.period.padEnd(28)}${e.company}` })),
  },
  skills: {
    help: "навыки",
    panel: "skills",
    run: () => profile.skills.map((s) => ({ text: `${s.group}: ${s.items.join(", ")}` })),
  },
  contacts: {
    help: "как со мной связаться",
    panel: "whoami",
    run: () => profile.contacts.map((c) => ({ text: `${c.label}: ${c.href}`, tone: "cyan" as Tone, href: c.href })),
  },
  sudo: {
    help: "попробуйте",
    run: () => [{ text: "Permission denied: основы ИБ я как раз изучаю.", tone: "red" }],
  },
  clear: { help: "очистить экран", run: () => [] },
};

const greeting: Line[] = [{ text: "Введите 'help', чтобы увидеть команды.", tone: "dim" }];

function flashPanel(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  el.classList.remove("panel-flash");
  void el.offsetWidth; // перезапуск CSS-анимации
  el.classList.add("panel-flash");
}

export function Terminal() {
  const [history, setHistory] = useState<Line[]>(greeting);
  const [input, setInput] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // Прокручиваем только окно вывода, не всю страницу (scrollIntoView утащил бы страницу вниз при загрузке).
  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  function execute(raw: string) {
    const name = raw.trim().toLowerCase();
    const echo: Line = { text: `${PROMPT} ${raw}`, tone: "dim" };
    if (!name) {
      setHistory((h) => [...h, echo]);
      return;
    }
    setPast((p) => [raw, ...p]);
    setCursor(-1);

    const command = commands[name];
    if (name === "clear") {
      setHistory([]);
      return;
    }
    if (!command) {
      setHistory((h) => [...h, echo, { text: `command not found: ${name}. Введите 'help'.`, tone: "red" }]);
      return;
    }
    setHistory((h) => [...h, echo, ...command.run()]);
    if (command.panel) flashPanel(command.panel);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      execute(input);
      setInput("");
    } else if (e.key === "ArrowUp" && past.length > 0) {
      e.preventDefault();
      const next = Math.min(cursor + 1, past.length - 1);
      setCursor(next);
      setInput(past[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setInput(next >= 0 ? past[next] : "");
    }
  }

  return (
    <div onClick={() => inputRef.current?.focus()} className="cursor-text">
      <div ref={outputRef} aria-live="polite" className="max-h-72 overflow-y-auto whitespace-pre-wrap">
        {history.map((line, i) => (
          <p key={i} className={toneClass[line.tone ?? "fg"]}>
            {line.href ? (
              <a href={line.href} className="underline hover:text-green">
                {line.text}
              </a>
            ) : (
              line.text
            )}
          </p>
        ))}
      </div>
      <label className="mt-1 flex items-center gap-2">
        <span className="shrink-0 text-green">{PROMPT}</span>
        <span className="sr-only">Команда</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="send"
          className="min-w-0 flex-1 bg-transparent text-fg caret-green outline-none"
        />
      </label>
    </div>
  );
}
