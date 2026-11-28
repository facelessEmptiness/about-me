import type { Project } from "@/content/profile";
import { Bullets, Field } from "@/components/Panel";

export function ProjectEntry({ project, showName = true }: { project: Project; showName?: boolean }) {
  return (
    <article className="space-y-3">
      {showName && <h3 className="font-bold text-green">{project.name}</h3>}
      <p className="text-dim">
        {project.kind}
        {project.period ? `, ${project.period}` : ""}
      </p>
      <p>{project.summary}</p>
      <Field label="stack">{project.stack.join(", ")}</Field>
      {project.contribution.length > 0 && <Bullets items={project.contribution} />}
      {project.links.length > 0 && (
        <p className="flex flex-wrap gap-x-5">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} className="text-cyan underline hover:text-green">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </article>
  );
}
