import type { LucideIcon } from "lucide-react";
import { Bot, Briefcase, Code, GraduationCap, Languages, Layers, Radio, Send, UserRound } from "lucide-react";
import { asciiLogo } from "@/content/ascii";
import { profile } from "@/content/profile";

// Буквы N S (символ M) выделены светлым, как буквы в лого fastfetch; остальное — градиент.
const logoRuns: [string, boolean][] = asciiLogo
  .split(/(M+)/)
  .filter(Boolean)
  .map((part) => [part, part.startsWith("M")]);

type Row = { icon: LucideIcon; label: string; value: string; href?: string };

const telegram = profile.contacts.find((c) => c.label === "Telegram")!;
const github = profile.contacts.find((c) => c.label === "GitHub")!;
const openTo = profile.httpHeaders.find(([k]) => k === "X-Open-To")![1];

const rows: Row[] = [
  { icon: UserRound, label: "Роль", value: profile.role },
  { icon: Layers, label: "Стек", value: profile.coreStack.join(", ") },
  { icon: Briefcase, label: "Опыт", value: `${profile.experience.length} стажировки + дипломный проект` },
  { icon: Bot, label: "AI", value: `Claude Code, ${profile.aiProjects.items.length} закрытых проекта` },
  { icon: GraduationCap, label: "Учёба", value: `${profile.education.school}, ${profile.education.period}` },
  { icon: Languages, label: "Языки", value: profile.languages.join(", ") },
  { icon: Radio, label: "Открыт к", value: openTo },
  { icon: Send, label: "Telegram", value: "@" + telegram.href.split("/").pop(), href: telegram.href },
  { icon: Code, label: "GitHub", value: github.href.replace("https://", ""), href: github.href },
];

// Две строки цветов палитры, как в fastfetch
const swatches = [
  ["bg-surface1", "bg-red", "bg-green", "bg-yellow", "bg-blue", "bg-pink", "bg-teal", "bg-subtext"],
  ["bg-overlay", "bg-red/80", "bg-green/80", "bg-peach", "bg-sapphire", "bg-mauve", "bg-teal/80", "bg-lavender"],
];

export function Fastfetch() {
  return (
    <section aria-label="Обо мне коротко" className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
      <pre aria-hidden className="ascii-logo shrink-0 self-center text-[8.5px] leading-[1.15] font-bold sm:text-[11px] md:self-start lg:text-[13px]">
        {logoRuns.map(([text, letter], i) =>
          letter ? (
            <span key={i} className="text-lavender">
              {text}
            </span>
          ) : (
            text
          ),
        )}
      </pre>

      <div className="min-w-0">
        <h1 className="font-bold">
          <span className="text-mauve">nadir</span>
          <span className="text-text">@</span>
          <span className="text-mauve">about-me</span>
          <span className="sr-only"> — {profile.name}</span>
        </h1>
        <p aria-hidden className="text-overlay">
          ---------------
        </p>
        <p className="mb-1 font-bold text-lavender">{profile.name}</p>
        <dl className="space-y-0.5">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="grid grid-cols-[1.4rem_6.6rem_1fr] items-baseline">
              <Icon aria-hidden className="h-[1em] w-[1em] translate-y-[0.15em] text-blue" />
              <dt className="font-bold text-blue">{label}</dt>
              <dd className="min-w-0 break-words">
                {href ? (
                  <a href={href} className="underline decoration-text/30 hover:text-sapphire hover:decoration-sapphire">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div aria-hidden className="mt-4 grid w-fit grid-cols-8">
          {swatches.flat().map((c, i) => (
            <span key={i} className={`h-5 w-7 sm:h-6 sm:w-9 ${c}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
