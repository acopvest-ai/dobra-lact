/**
 * The mountains around Dobra, as three flat layers (far, middle, near) plus a
 * line of firs on the near ridge. Pure SVG, so it costs nothing to animate.
 * Each layer is cropped from the middle on narrow screens (xMidYMax slice).
 */

const W = 800;
const H = 300;

/** A layered fir: three stacked soft triangles and a trunk. */
function fir(x: number, base: number, h: number) {
  const w = h * 0.5;
  const tiers = [0, 0.3, 0.58].map((t, i) => {
    const top = base - h + t * h;
    const bottom = base - h * (0.38 - i * 0.16) + t * h * 0.35;
    const half = (w / 2) * (0.62 + i * 0.22);
    return `M${x.toFixed(1)} ${top.toFixed(1)} Q${(x + half * 0.4).toFixed(1)} ${(top + (bottom - top) * 0.55).toFixed(1)} ${(x + half).toFixed(1)} ${bottom.toFixed(1)} L${(x - half).toFixed(1)} ${bottom.toFixed(1)} Q${(x - half * 0.4).toFixed(1)} ${(top + (bottom - top) * 0.55).toFixed(1)} ${x.toFixed(1)} ${top.toFixed(1)}Z`;
  });
  return `${tiers.join(" ")} M${(x - 1.6).toFixed(1)} ${(base - h * 0.12).toFixed(1)} h3.2 v${(h * 0.14).toFixed(1)} h-3.2Z`;
}

/* Near ridge height at x (matches NEAR path), so firs stand on it. */
function nearY(x: number) {
  return 236 - Math.sin((x / W) * Math.PI * 2.2 + 0.6) * 18 - Math.sin((x / W) * Math.PI * 5.3) * 6;
}

const NEAR = (() => {
  let d = `M0 ${nearY(0).toFixed(1)}`;
  for (let x = 20; x <= W; x += 20) d += ` L${x} ${nearY(x).toFixed(1)}`;
  return `${d} L${W} ${H} L0 ${H}Z`;
})();

const FIRS = (() => {
  const spots = [18, 46, 70, 104, 132, 150, 196, 238, 262, 300, 330, 348, 392, 520, 548, 576, 600, 640, 664, 700, 728, 752, 784];
  return spots
    .map((x, i) => fir(x, nearY(x) + 6, 30 + ((i * 37) % 26)))
    .join(" ");
})();

const FAR =
  "M0 150 Q40 128 80 138 Q130 92 180 112 Q230 70 290 96 Q330 58 380 84 Q430 50 480 82 Q540 64 590 98 Q640 72 690 104 Q740 86 800 112 L800 300 L0 300Z";
const MID =
  "M0 196 Q60 160 120 176 Q180 132 250 160 Q300 120 360 150 Q420 172 470 140 Q530 108 600 150 Q660 168 720 140 Q760 128 800 150 L800 300 L0 300Z";

type Layer = "far" | "mid" | "near";

export function Ridges({ className = "", layers = ["far", "mid", "near"] }: { className?: string; layers?: Layer[] }) {
  const has = (l: Layer) => layers.includes(l);
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      {has("far") && (
      <svg data-ridge="far" className="absolute inset-x-0 bottom-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        <path d={FAR} fill="#c4d8cb" />
      </svg>
      )}
      {has("mid") && (
      <svg data-ridge="mid" className="absolute inset-x-0 bottom-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        <path d={MID} fill="#62906b" />
      </svg>
      )}
      {has("near") && (
      <svg data-ridge="near" className="absolute inset-x-0 bottom-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        <path d={FIRS} fill="#1a422c" />
        <path d={NEAR} fill="#1f4a32" />
      </svg>
      )}
    </div>
  );
}
