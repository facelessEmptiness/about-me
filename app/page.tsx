import { Fastfetch } from "@/components/Fastfetch";
import { GhosttyWindow } from "@/components/GhosttyWindow";
import { ProjectEntry } from "@/components/ProjectEntry";
import { Chevron, StarshipPrompt } from "@/components/StarshipPrompt";
import { Terminal } from "@/components/Terminal";
import { Bullets, CommandBlock, Ext, MdHeading } from "@/components/term";
import { profile } from "@/content/profile";

const projectDirs = [
  { dir: "careerbond/", project: profile.mainProject, note: "главный проект" },
  ...profile.aiProjects.items.map((p) => ({ dir: `${slug(p.name)}/`, project: p, note: "закрытый, AI-разработка" })),
  { dir: "url-shortener/", project: profile.petProject, note: "пет-проект" },
];

function slug(name: string) {
  return name.toLowerCase().includes("бот") ? "mentor-bots" : "association-platform";
}

const skillsUsed = [
  ["grilling", "прожарка требований до кода"],
  ["domain-modeling", "глоссарий и ADR"],
  ["codebase-design", "структура модулей"],
  ["frontend-design", "дизайн"],
  ["improve-codebase-architecture", "ревью перед PR"],
];

export default function Home() {
  return (
    <GhosttyWindow title="nadir@about-me: ~">
      <main className="text-[13px] leading-[1.65] sm:text-[14.5px]">
        <div id="fetch" className="scroll-mt-4">
          <Fastfetch />
        </div>

        <Terminal />

        <div className="mt-6 border-t border-surface0/70">
          <CommandBlock id="about" command="cat about.md">
            <div className="max-w-[90ch] space-y-2">
              <MdHeading>О себе</MdHeading>
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <MdHeading level={2}>Интересы</MdHeading>
              {profile.interests.map((i) => (
                <p key={i.title}>
                  <span className="font-bold text-yellow">**{i.title}**</span> — {i.text}
                </p>
              ))}
            </div>
          </CommandBlock>

          <CommandBlock id="projects" command="ls -l ~/projects">
            <p className="text-subtext">total {projectDirs.length}</p>
            <ul className="overflow-x-auto">
              {projectDirs.map(({ dir, project, note }) => (
                <li key={dir} className="whitespace-pre">
                  <span className="text-subtext">drwxr-xr-x </span>
                  <span className="font-bold text-blue">{dir.padEnd(23)}</span>
                  <span className="text-overlay"> {note}: </span>
                  {project.stack.slice(0, 4).join(", ")}
                </li>
              ))}
            </ul>
          </CommandBlock>

          <CommandBlock id="careerbond" command="cat projects/careerbond/README.md">
            <div className="max-w-[90ch]">
              <ProjectEntry project={profile.mainProject} />
            </div>
          </CommandBlock>

          <CommandBlock id="ai-work" command="cat ai-work.md">
            <MdHeading>AI-разработка: {profile.aiProjects.client}</MdHeading>
            <p className="mt-2 max-w-[90ch]">{profile.aiProjects.intro}</p>
            <p className="text-subtext">&gt; Код закрыт, поэтому без ссылок.</p>
            <div className="mt-4 grid gap-6 lg:grid-cols-2">
              {profile.aiProjects.items.map((p) => (
                <ProjectEntry key={p.name} project={p} />
              ))}
            </div>
          </CommandBlock>

          <CommandBlock id="url-shortener" command="cat projects/url-shortener/README.md">
            <div className="max-w-[90ch]">
              <ProjectEntry project={profile.petProject} />
            </div>
          </CommandBlock>

          <CommandBlock id="experience" command="cat experience.log">
            <ol className="max-w-[100ch] space-y-3">
              {profile.experience.map((e) => (
                <li key={e.company}>
                  <p>
                    <span className="text-peach">[{e.period}]</span>{" "}
                    <span className="font-bold text-green">{e.company}</span>{" "}
                    <span className="text-subtext">{e.role}</span>
                  </p>
                  <div className="pl-4">
                    <Bullets items={e.points} />
                  </div>
                </li>
              ))}
            </ol>
          </CommandBlock>

          <CommandBlock id="skills" command="cat skills.toml">
            <div className="space-y-1.5">
              {profile.skills.map((s) => (
                <p key={s.group}>
                  <span className="text-mauve">[{s.group}]</span>
                  <br />
                  <span className="text-blue">items</span> <span className="text-overlay">=</span>{" "}
                  <span className="text-overlay">[</span>
                  {s.items.map((item, i) => (
                    <span key={item}>
                      <span className="text-green">&quot;{item}&quot;</span>
                      {i < s.items.length - 1 && <span className="text-overlay">, </span>}
                    </span>
                  ))}
                  <span className="text-overlay">]</span>
                </p>
              ))}
              <p className="pt-2">
                <span className="text-mauve">[languages]</span>
                <br />
                {profile.languages.join(", ")}
              </p>
            </div>
          </CommandBlock>

          <CommandBlock id="todo" command="cat todo.md">
            <MdHeading>Чему хочу научиться</MdHeading>
            <ul className="mt-2 max-w-[90ch] space-y-2">
              {profile.learning.map((l) => (
                <li key={l.title} className="grid grid-cols-[3.2rem_1fr]">
                  <span aria-hidden className="text-peach">
                    - [ ]
                  </span>
                  <span>
                    <span className="font-bold text-yellow">{l.title}.</span> {l.text}
                  </span>
                </li>
              ))}
            </ul>
          </CommandBlock>

          <CommandBlock id="colophon" command="cat .claude/skills/SOURCES.md">
            <p className="max-w-[90ch]">
              Эта страница сделана через Claude Code в ветке <span className="text-yellow">feature/about-page</span> и
              попала в main через pull request. Скиллы:
            </p>
            <ul className="mt-2">
              {skillsUsed.map(([name, use]) => (
                <li key={name} className="sm:whitespace-pre">
                  <span className="text-green">{name.padEnd(31)}</span>
                  <span className="text-subtext">{use}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              <Ext href={profile.repo}>README: как я работал с Claude Code, где агент ошибался</Ext>
            </p>
          </CommandBlock>

          <div aria-hidden className="pt-5 pb-2">
            <StarshipPrompt />
            <p className="mt-0.5">
              <Chevron /> <span className="cursor" />
            </p>
          </div>
        </div>
      </main>
    </GhosttyWindow>
  );
}
