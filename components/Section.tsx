import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-12">
      <h2 id={`${id}-title`} className="mb-6 font-mono text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
