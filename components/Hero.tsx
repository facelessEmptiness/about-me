import { profile } from "@/content/profile";

/** Первый экран оформлен как HTTP-ответ: так бэкендер говорит «я на связи». */
const headers: [string, string][] = [
  ["X-Role", "backend; lang=go"],
  ["X-Open-To", "remote, internship"],
  ["X-Learning", "next.js, ai-products"],
];

export function Hero() {
  return (
    <header className="pt-16 pb-14 sm:pt-24">
      <pre
        aria-label={`Открыт к: ${profile.openTo}`}
        className="mb-10 overflow-x-auto rounded-md bg-code px-4 py-3 font-mono text-[13px] leading-6 sm:text-sm"
      >
        <span className="text-muted">HTTP/1.1 </span>
        <span className="font-semibold text-ok">200 OK</span>
        {headers.map(([key, value]) => (
          <span key={key}>
            {"\n"}
            <span className="text-accent">{key}</span>
            <span className="text-muted">: </span>
            {value}
          </span>
        ))}
      </pre>

      <h1 className="font-mono text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
      <p className="mt-4 max-w-[34ch] text-xl text-fg/90 sm:text-2xl sm:leading-snug">
        {profile.headline}
      </p>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {profile.contacts.map((c) => (
          <li key={c.label}>
            <a href={c.href} className="text-accent underline hover:no-underline">
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
