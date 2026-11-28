"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Chevron, StarshipPrompt } from "@/components/StarshipPrompt";
import { profile } from "@/content/profile";

type Tone = "text" | "subtext" | "overlay" | "green" | "yellow" | "blue" | "sapphire" | "mauve" | "red" | "peach";
type Line = { text: string; tone?: Tone; href?: string; echo?: boolean; ok?: boolean };
type Command = { help: string; block?: string; run: () => Line[] };

const toneClass: Record<Tone, string> = {
  text: "text-text",
  subtext: "text-subtext",
  overlay: "text-overlay",
  green: "text-green",
  yellow: "text-yellow",
  blue: "text-blue",
  sapphire: "text-sapphire",
  mauve: "text-mauve",
  red: "text-red",
  peach: "text-peach",
};

const commands: Record<string, Command> = {
  help: {
    help: "список команд",
    run: () => [
      { text: "Команды:", tone: "mauve" },
      ...Object.entries(commands).map(([name, c]) => ({ text: `  ${name.padEnd(12)}${c.help}` })),
    ],
  },
  whoami: {
    help: "кто я",
    block: "fetch",
    run: () => [{ text: profile.name, tone: "mauve" }, { text: profile.headline }],
  },
  projects: {
    help: "проекты",
    block: "projects",
    run: () => [
      { text: `${profile.mainProject.name}/  ${profile.mainProject.kind.toLowerCase()}`, tone: "blue" },
      ...profile.aiProjects.items.map((p) => ({ text: `${p.name}/  ${p.kind.toLowerCase()}`, tone: "blue" as Tone })),
      { text: `${profile.petProject.name}/  ${profile.petProject.kind.toLowerCase()}`, tone: "blue" },
    ],
  },
  ai: {
    help: "как я работаю с Claude Code",
    block: "ai-work",
    run: () => [{ text: profile.aiProjects.intro }],
  },
  experience: {
    help: "стажировки",
    block: "experience",
    run: () => profile.experience.map((e) => ({ text: `${e.period.padEnd(28)}${e.company}` })),
  },
  skills: {
    help: "навыки",
    block: "skills",
    run: () => profile.skills.map((s) => ({ text: `${s.group}: ${s.items.join(", ")}` })),
  },
  contacts: {
    help: "как со мной связаться",
    block: "fetch",
    run: () => profile.contacts.map((c) => ({ text: `${c.label}: ${c.href}`, tone: "sapphire" as Tone, href: c.href })),
  },
  sudo: {
    help: "попробуйте",
    run: () => [{ text: "nadir is not in the sudoers file. Основы ИБ я как раз изучаю.", tone: "red" }],
  },
  clear: { help: "очистить вывод", run: () => [] },
};

/** Ошибочные команды «возвращают» ненулевой код: ❯ краснеет, как в Starship. */
const failing = new Set(["sudo"]);

function flashBlock(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  el.classList.remove("block-flash");
  void el.offsetWidth; // перезапуск CSS-анимации
  el.classList.add("block-flash");
}

function useClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Terminal() {
  const [history, setHistory] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [lastOk, setLastOk] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const time = useClock();

  // Прокручиваем только окно вывода, не всю страницу.
  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  function execute(raw: string) {
    const name = raw.trim().toLowerCase();
    if (!name) return;
    setPast((p) => [raw, ...p]);
    setCursor(-1);

    if (name === "clear") {
      setHistory([]);
      setLastOk(true);
      return;
    }
    const command = commands[name];
    const ok = Boolean(command) && !failing.has(name);
    const echo: Line = { text: raw, echo: true, ok: lastOk };
    setLastOk(ok);
    if (!command) {
      setHistory((h) => [...h, echo, { text: `bash: ${name}: command not found. Введите 'help'.`, tone: "red" }]);
      return;
    }
    setHistory((h) => [...h, echo, ...command.run()]);
    if (command.block) flashBlock(command.block);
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
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  }

  return (
    <section aria-label="Командная строка" className="mt-6" onClick={() => inputRef.current?.focus()}>
      <StarshipPrompt time={time ?? "--:--"} />
      <label className="mt-0.5 flex items-center gap-2">
        <Chevron ok={lastOk} />
        <span className="sr-only">Команда</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="help"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="send"
          className="min-w-0 flex-1 bg-transparent text-text caret-rosewater outline-none placeholder:text-overlay"
        />
      </label>

      <div ref={outputRef} aria-live="polite" className="mt-1 max-h-80 overflow-y-auto whitespace-pre-wrap">
        {history.map((line, i) =>
          line.echo ? (
            <p key={i} className="mt-2 first:mt-0">
              <Chevron ok={line.ok} /> {line.text}
            </p>
          ) : (
            <p key={i} className={toneClass[line.tone ?? "text"]}>
              {line.href ? (
                <a href={line.href} className="underline hover:text-sapphire">
                  {line.text}
                </a>
              ) : (
                line.text
              )}
            </p>
          ),
        )}
      </div>
    </section>
  );
}
