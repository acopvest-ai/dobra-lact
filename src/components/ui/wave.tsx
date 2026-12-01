/**
 * The milk edge: a soft wave that slides forever. Two periods side by side in a
 * 200%-wide SVG so the CSS loop is seamless. Use it on top of (or under) any
 * block to give it a poured, liquid edge.
 */

const PERIOD = 720;
const AMP = 14;

function wavePath(amp: number, phase: number) {
  /* One smooth swell per period, built from quadratic curves; two periods in total. */
  let d = `M0 ${30 + Math.sin(phase) * amp}`;
  const steps = 8;
  for (let i = 1; i <= steps * 2; i++) {
    const x = (i / steps) * PERIOD;
    const y = 30 + Math.sin(phase + (i / steps) * Math.PI * 2) * amp;
    const cx = x - PERIOD / steps / 2;
    const cy = 30 + Math.sin(phase + ((i - 0.5) / steps) * Math.PI * 2) * amp * 1.04;
    d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L${PERIOD * 2} 60 L0 60Z`;
}

const PATH_A = wavePath(AMP, 0);
const PATH_B = wavePath(AMP * 0.7, 1.4);

export function Wave({
  color,
  back,
  flip = false,
  className = "",
  speed = 9,
}: {
  /** Front fill. */
  color: string;
  /** Optional slower layer behind, for depth. */
  back?: string;
  flip?: boolean;
  className?: string;
  speed?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-8 overflow-hidden sm:h-10 ${flip ? "rotate-180" : ""} ${className}`}
    >
      {back && (
        <svg
          className="wave"
          style={{ ["--wave-speed" as string]: `${speed * 1.7}s`, animationDirection: "reverse" }}
          viewBox={`0 0 ${PERIOD * 2} 60`}
          preserveAspectRatio="none"
        >
          <path d={PATH_B} fill={back} />
        </svg>
      )}
      <svg className="wave" style={{ ["--wave-speed" as string]: `${speed}s` }} viewBox={`0 0 ${PERIOD * 2} 60`} preserveAspectRatio="none">
        <path d={PATH_A} fill={color} />
      </svg>
    </div>
  );
}
