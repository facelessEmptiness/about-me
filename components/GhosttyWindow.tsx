import type { ReactNode } from "react";
import { Wallpaper } from "@/components/Wallpaper";

/**
 * Окно терминала как мой Ghostty: заголовок по центру, обои под тёмной темой (20%).
 * Обои внутри окна — position: fixed, обрезанные clip-path окна, как картинка, приклеенная к экрану.
 * Поэтому при прокрутке длинного вывода сцена не растягивается.
 */
export function GhosttyWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative min-h-dvh sm:px-6 sm:py-8">
      <Wallpaper className="fixed inset-0 -z-10 h-full w-full opacity-60" />

      <div className="mx-auto max-w-[1200px] shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:rounded-[10px]">
        <div className="relative bg-base ring-1 ring-black/40 [clip-path:inset(0)] sm:rounded-[10px] sm:[clip-path:inset(0_round_10px)]">
          {/* Внутри окна без огней: квадраты окон мешают читать текст на телефоне. */}
          <Wallpaper lights={false} className="pointer-events-none fixed inset-0 h-full w-full opacity-20" />

          <div className="relative flex h-9 items-center justify-center bg-mantle/95 px-3">
            <p className="truncate px-20 text-[13px] font-bold text-subtext">{title}</p>
            <div aria-hidden className="absolute right-3 flex gap-2">
              {["—", "□", "✕"].map((b) => (
                <span
                  key={b}
                  className="grid h-5 w-5 place-items-center rounded-full bg-surface0 text-[10px] leading-none text-subtext"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="relative px-[14px] py-3 sm:px-5 sm:py-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
