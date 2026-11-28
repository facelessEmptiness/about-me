/**
 * Своя сцена «закат над многоэтажками» по мотивам обоев моего терминала.
 * Нарисована здесь же, без чужих картинок (см. docs/adr/0003).
 */

// Силуэты зданий: [x, ширина, высота] на холсте 1600×900. Окна — детерминированные, без Math.random.
const far: [number, number, number][] = [
  [0, 120, 330], [110, 90, 410], [190, 140, 300], [320, 110, 460], [420, 160, 360],
  [570, 100, 520], [660, 150, 390], [800, 120, 470], [910, 170, 340], [1070, 110, 500],
  [1170, 150, 380], [1310, 120, 450], [1420, 180, 320],
];
const near: [number, number, number][] = [
  [-20, 220, 260], [190, 180, 340], [360, 260, 220], [610, 200, 300], [800, 240, 250],
  [1030, 190, 330], [1210, 230, 270], [1430, 200, 310],
];

function windows([x, w, h]: [number, number, number], seed: number) {
  const rects = [];
  const cols = Math.floor((w - 20) / 22);
  const rows = Math.floor((h - 30) / 30);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r * 7 + c * 13 + seed) % 9 !== 0) continue;
      rects.push(<rect key={`${r}-${c}`} x={x + 12 + c * 22} y={900 - h + 20 + r * 30} width="10" height="14" />);
    }
  }
  return rects;
}

export function Wallpaper({ className = "", lights = true }: { className?: string; lights?: boolean }) {
  const skyId = lights ? "sky-desktop" : "sky-window"; // id уникален: на странице два экземпляра
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2f5c" />
          <stop offset="0.35" stopColor="#7a4f86" />
          <stop offset="0.6" stopColor="#c46f8f" />
          <stop offset="0.8" stopColor="#e89a8a" />
          <stop offset="1" stopColor="#f0b48f" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${skyId})`} />
      <g fill="#2a2140">
        {far.map(([x, w, h]) => (
          <rect key={x} x={x} y={900 - h} width={w} height={h} />
        ))}
      </g>
      {lights && (
        <g fill="#f5c2a0" opacity="0.35">
          {far.map((b, i) => windows(b, i))}
        </g>
      )}
      <g fill="#17121f">
        {near.map(([x, w, h]) => (
          <rect key={x} x={x} y={900 - h} width={w} height={h} />
        ))}
      </g>
      {lights && (
        <g fill="#f9c99a" opacity="0.5">
          {near.map((b, i) => windows(b, i + 3))}
        </g>
      )}
    </svg>
  );
}
