import type { ReactNode } from "react";

/** Панель TUI-дашборда: зелёная рамка, заголовок врезан в верхнюю границу. */
export function Panel({
  id,
  title,
  className = "",
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative mt-3 scroll-mt-6 border border-line px-4 pt-6 pb-4 ${className}`}
    >
      <h2
        id={`${id}-title`}
        className="absolute -top-[0.8em] left-1/2 max-w-[calc(100%-2rem)] -translate-x-1/2 truncate bg-bg px-2 font-bold text-yellow"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Строка «метка: значение» в духе вывода утилит. */
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p>
      <span className="text-cyan">{label}:</span> {children}
    </p>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1.25rem_1fr]">
          <span aria-hidden className="text-green">
            ›
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
