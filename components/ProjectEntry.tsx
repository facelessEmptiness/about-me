import type { Project } from "@/content/profile";
import { Bullets, Ext, MdHeading } from "@/components/term";

/** Проект в виде `cat README.md`: заголовок, описание, стек, вклад, ссылки. */
export function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="space-y-2">
      <MdHeading>{project.name}</MdHeading>
      <p className="text-subtext">
        {project.kind}
        {project.period ? `, ${project.period}` : ""}
      </p>
      <p>{project.summary}</p>
      <p>
        <span className="text-yellow">**Стек:**</span> {project.stack.join(", ")}
      </p>
      {project.contribution.length > 0 && (
        <>
          <MdHeading level={2}>Мой вклад</MdHeading>
          <Bullets items={project.contribution} />
        </>
      )}
      {project.links.length > 0 && (
        <p className="flex flex-wrap gap-x-5">
          {project.links.map((l) => (
            <Ext key={l.href} href={l.href}>
              {l.label}
            </Ext>
          ))}
        </p>
      )}
    </article>
  );
}
