import type { CSSProperties } from "react";
import { Bullets, Field, Panel } from "@/components/Panel";
import { ProjectEntry } from "@/components/ProjectEntry";
import { Terminal } from "@/components/Terminal";
import { profile } from "@/content/profile";

const bootLog = [
  "mount /profile",
  `load experience (${profile.experience.length})`,
  "start claude-code",
  "listen telegram, github",
];

const skillsUsed = [
  ["grilling", "прожарка требований"],
  ["domain-modeling", "глоссарий и ADR"],
  ["codebase-design", "структура модулей"],
  ["frontend-design", "дизайн"],
  ["improve-codebase-architecture", "ревью перед PR"],
];

export default function Home() {
  return (
    <main className="mx-auto grid max-w-[1680px] grid-cols-1 gap-x-3 gap-y-4 px-3 py-6 md:grid-cols-2 lg:grid-cols-12">
      <h1 className="sr-only">{profile.name}</h1>

      <Panel id="whoami" title="whoami" className="md:col-span-2 lg:col-span-4">
        <div className="space-y-4">
          <div>
            <p className="text-2xl font-bold text-green sm:text-3xl">{profile.name}</p>
            <p className="mt-1">{profile.headline}</p>
          </div>

          <div aria-hidden className="text-[13px]">
            <p>
              <span className="text-dim">HTTP/1.1</span> <span className="font-bold text-green">200 OK</span>
            </p>
            {profile.httpHeaders.map(([key, value]) => (
              <p key={key}>
                <span className="text-cyan">{key}</span>
                <span className="text-dim">: </span>
                {value}
              </p>
            ))}
          </div>

          <div aria-hidden className="text-[13px] text-dim">
            {bootLog.map((line, i) => (
              <p key={line} className="boot-line" style={{ "--i": i } as CSSProperties}>
                [ <span className="text-green">OK</span> ] {line}
              </p>
            ))}
          </div>

          <p className="flex flex-wrap gap-x-6">
            {profile.contacts.map((c) => (
              <a key={c.label} href={c.href} className="text-cyan underline hover:text-green">
                {c.label}
              </a>
            ))}
          </p>
        </div>
      </Panel>

      <Panel id="careerbond" title={`${profile.mainProject.name} — главный проект`} className="lg:col-span-5">
        <ProjectEntry project={profile.mainProject} showName={false} />
      </Panel>

      <Panel id="git" title="git: about-me" className="lg:col-span-3">
        <div className="space-y-3">
          <Field label="branch">feature/about-page → main (PR)</Field>
          <p>Страница сделана через Claude Code. Скиллы:</p>
          <ul>
            {skillsUsed.map(([name, use]) => (
              <li key={name}>
                <span className="text-green">{name}</span>
                <span className="text-dim"> {use}</span>
              </li>
            ))}
          </ul>
          <p>
            <a href={profile.repo} className="text-cyan underline hover:text-green">
              README: как я работал с Claude Code
            </a>
          </p>
        </div>
      </Panel>

      <Panel id="ai-work" title="AI-разработка" className="md:col-span-2 lg:col-span-7">
        <p>{profile.aiProjects.intro}</p>
        <p className="mt-1 text-dim">Заказчик: {profile.aiProjects.client}. Код закрыт, поэтому без ссылок.</p>
        <div className="mt-5 grid gap-6 xl:grid-cols-2">
          {profile.aiProjects.items.map((p) => (
            <ProjectEntry key={p.name} project={p} />
          ))}
        </div>
      </Panel>

      <Panel id="experience" title="experience" className="md:col-span-2 lg:col-span-5">
        <ol className="space-y-5">
          {profile.experience.map((e) => (
            <li key={e.company}>
              <p>
                <span className="font-bold text-green">{e.company}</span>
                <span className="text-dim"> {e.period}</span>
              </p>
              <p className="text-yellow">{e.role}</p>
              <div className="mt-1">
                <Bullets items={e.points} />
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel id="about" title="about" className="lg:col-span-4">
        <div className="space-y-3">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {profile.interests.map((i) => (
            <div key={i.title}>
              <p className="font-bold text-green">{i.title}</p>
              <p>{i.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel id="skills" title="skills" className="lg:col-span-4">
        <dl className="space-y-2">
          {profile.skills.map((s) => (
            <div key={s.group}>
              <dt className="text-cyan">{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel id="learning" title="todo: чему хочу научиться" className="md:col-span-2 lg:col-span-4">
        <ul className="space-y-3">
          {profile.learning.map((l) => (
            <li key={l.title} className="grid grid-cols-[2.5rem_1fr]">
              <span aria-hidden className="text-dim">
                [ ]
              </span>
              <span>
                <span className="font-bold text-green">{l.title}</span>
                <br />
                {l.text}
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel id="url-shortener" title={profile.petProject.name} className="lg:col-span-6">
        <ProjectEntry project={profile.petProject} showName={false} />
      </Panel>

      <Panel id="education" title="education" className="lg:col-span-6">
        <div className="space-y-3">
          <p>
            <span className="font-bold text-green">{profile.education.school}</span>
            <span className="text-dim"> {profile.education.period}</span>
          </p>
          <p>{profile.education.degree}</p>
          <Field label="языки">{profile.languages.join(", ")}</Field>
        </div>
      </Panel>

      <Panel id="terminal" title="terminal" className="md:col-span-2 lg:col-span-12">
        <Terminal />
      </Panel>
    </main>
  );
}
