import type { ReactNode } from "react";
import { Clock, Folder, GitBranch, Hexagon, UserRound } from "lucide-react";

const icon = "inline h-[1em] w-[1em] -mt-[0.15em] mr-1.5";

/** Строка приглашения Starship, пресет catppuccin-powerline. */
export function StarshipPrompt({ time }: { time?: ReactNode }) {
  return (
    <div aria-hidden className="flex flex-wrap items-center gap-y-1 text-[13px] leading-6 font-bold text-crust sm:text-sm">
      <span className="flex whitespace-nowrap">
        <span className="pl-seg bg-red">
          <UserRound className={icon} />
          nadir
        </span>
        <span className="pl-seg bg-peach">
          <Folder className={icon} />
          ~/about-me
        </span>
        <span className="pl-seg hidden bg-yellow sm:inline">
          <GitBranch className={icon} />
          feature/about-page
        </span>
        <span className="pl-seg hidden bg-green sm:inline">
          <Hexagon className={icon} />
          next.js
        </span>
        {time !== undefined && (
          <span className="pl-seg bg-lavender">
            <Clock className={icon} />
            {time}
          </span>
        )}
      </span>
    </div>
  );
}

export function Chevron({ ok = true }: { ok?: boolean }) {
  return (
    <span aria-hidden data-exit={ok ? "ok" : "error"} className={`font-bold ${ok ? "text-mauve" : "text-red"}`}>
      ❯
    </span>
  );
}
