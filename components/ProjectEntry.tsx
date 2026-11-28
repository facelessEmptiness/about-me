import type { Project } from "@/content/profile";

export function ProjectEntry({ project, lead = false }: { project: Project; lead?: boolean }) {
  return (
    <article className={lead ? "" : "mt-10 first:mt-0"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className={`font-mono font-semibold ${lead ? "text-2xl" : "text-lg"}`}>{project.name}</h3>
        <p className="text-sm text-muted">
          {project.kind}
          {project.period ? `, ${project.period}` : ""}
        </p>
      </div>

      <p className="mt-2 max-w-[68ch]">{project.summary}</p>
      <p className="mt-2 text-sm text-muted">{project.stack.join(", ")}</p>

      {project.contribution.length > 0 && (
        <ul className="mt-4 max-w-[68ch] list-disc space-y-1 pl-5 marker:text-accent">
          {project.contribution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {project.links.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-x-5">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} className="text-accent underline hover:no-underline">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </article>
  );
}
