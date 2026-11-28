import type { ReactNode } from "react";
import { Chevron, StarshipPrompt } from "@/components/StarshipPrompt";

/** Уже выполненная команда: приглашение Starship, ❯ команда, вывод. */
export function CommandBlock({ id, command, children }: { id: string; command: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={command} className="-mx-2 scroll-mt-4 rounded px-2 pt-5 pb-1">
      <StarshipPrompt />
      <p className="mt-0.5">
        <Chevron /> <span className="text-text">{command}</span>
      </p>
      <div className="mt-2">{children}</div>
    </section>
  );
}

/** Заголовок markdown, как его подсвечивает bat. */
export function MdHeading({ level = 1, children }: { level?: 1 | 2; children: ReactNode }) {
  const Tag = level === 1 ? "h2" : "h3";
  return (
    <Tag className={`font-bold ${level === 1 ? "text-mauve" : "text-blue"}`}>
      <span aria-hidden>{"#".repeat(level)} </span>
      {children}
    </Tag>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1.5rem_1fr]">
          <span aria-hidden className="text-peach">
            -
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-sapphire underline decoration-sapphire/40 hover:decoration-sapphire">
      {children}
    </a>
  );
}
