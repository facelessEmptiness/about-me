import { Hero } from "@/components/Hero";
import { ProjectEntry } from "@/components/ProjectEntry";
import { Section } from "@/components/Section";
import { profile } from "@/content/profile";

const skillsUsed = [
  ["grilling, grill-with-docs", "прожарка требований до кода"],
  ["domain-modeling", "глоссарий и ADR"],
  ["codebase-design", "структура модулей"],
  ["frontend-design", "визуальное направление"],
  ["improve-codebase-architecture", "ревью перед pull request"],
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-5 sm:px-8">
      <Hero />

      <Section id="about" title="Обо мне">
        <div className="max-w-[68ch] space-y-4">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          {profile.interests.map((i) => (
            <div key={i.title}>
              <dt className="font-mono font-semibold">{i.title}</dt>
              <dd className="mt-1 text-fg/85">{i.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="main-project" title="Главный проект">
        <ProjectEntry project={profile.mainProject} lead />
      </Section>

      <Section id="ai" title="AI-разработка">
        <p className="max-w-[68ch]">
          {profile.aiProjects.intro} Заказчик — {profile.aiProjects.client}; код закрыт, поэтому без ссылок.
        </p>
        <div className="mt-8">
          {profile.aiProjects.items.map((p) => (
            <ProjectEntry key={p.name} project={p} />
          ))}
        </div>
      </Section>

      <Section id="pet" title="Пет-проект">
        <ProjectEntry project={profile.petProject} />
      </Section>

      <Section id="experience" title="Опыт">
        <ol className="space-y-8">
          {profile.experience.map((e) => (
            <li key={e.company} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <p className="text-sm text-muted sm:pt-1">{e.period}</p>
              <div>
                <h3 className="font-semibold">
                  {e.company}
                  <span className="font-normal text-muted">, {e.role.toLowerCase()}</span>
                </h3>
                <ul className="mt-2 max-w-[62ch] space-y-1">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education" title="Учёба и навыки">
        <p>
          <span className="font-semibold">{profile.education.school}</span>, {profile.education.degree.toLowerCase()},{" "}
          {profile.education.period}
        </p>
        <p className="mt-1 text-muted">{profile.languages.join("; ")}</p>
        <dl className="mt-8 space-y-2">
          {profile.skills.map((s) => (
            <div key={s.group} className="grid gap-x-6 sm:grid-cols-[11rem_1fr]">
              <dt className="text-muted">{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="learning" title="Чему хочу научиться">
        <dl className="grid gap-6 sm:grid-cols-3">
          {profile.learning.map((l) => (
            <div key={l.title}>
              <dt className="font-mono font-semibold">{l.title}</dt>
              <dd className="mt-1 text-fg/85">{l.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="colophon" title="Как сделана эта страница">
        <p className="max-w-[68ch]">
          Next.js и Vercel, через Claude Code. Работа шла в отдельной ветке и попала в main через pull request. В
          репозитории есть журнал решений и разбор: что я поручал агенту, что правил сам и где агент ошибался.
        </p>
        <ul className="mt-6 space-y-1">
          {skillsUsed.map(([name, use]) => (
            <li key={name}>
              <code className="font-mono text-[15px] text-accent">{name}</code>
              <span className="text-muted"> — {use}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <a href={profile.repo} className="text-accent underline hover:no-underline">
            Репозиторий и README
          </a>
        </p>
      </Section>

      <footer className="border-t border-line py-10 text-sm text-muted">
        <p>
          {profile.name}:{" "}
          {profile.contacts.map((c, i) => (
            <span key={c.label}>
              {i > 0 && ", "}
              <a href={c.href} className="underline hover:no-underline">
                {c.label}
              </a>
            </span>
          ))}
        </p>
      </footer>
    </main>
  );
}
