/**
 * Brand marks, drawn for the site: the heart crest (after the shield on the
 * bottle label), the milk drop, a star and small UI icons. All inherit color.
 */

type IconProps = { className?: string };

/** The crest: a soft shield in berry, a cream heart, a mountain line underneath. */
export function Crest({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path
        d="M24 2 C33 2 42 5 46 8 L46 30 C46 43 35 51 24 54 C13 51 2 43 2 30 L2 8 C6 5 15 2 24 2Z"
        fill="var(--berry)"
      />
      <path
        d="M24 5.5 C32 5.5 39.5 8 42.6 10.4 L42.6 30 C42.6 41 33.4 47.8 24 50.6 C14.6 47.8 5.4 41 5.4 30 L5.4 10.4 C8.5 8 16 5.5 24 5.5Z"
        fill="none"
        stroke="var(--butter)"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <path
        d="M24 26.5 C19 22.6 14.5 19.6 14.5 15.6 C14.5 12.8 16.7 10.8 19.2 10.8 C21.2 10.8 22.9 12 24 13.8 C25.1 12 26.8 10.8 28.8 10.8 C31.3 10.8 33.5 12.8 33.5 15.6 C33.5 19.6 29 22.6 24 26.5Z"
        fill="var(--milk)"
      />
      <path
        d="M8 41 L16 33 L21 37 L28 29 L40 41"
        fill="none"
        stroke="var(--milk)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Wordmark: crest + name + the line printed on the bottle. */
export function Logo({ tone = "ink", compact = false }: { tone?: "ink" | "milk"; compact?: boolean }) {
  const name = tone === "milk" ? "text-milk" : "text-pine-deep";
  const line = tone === "milk" ? "text-butter" : "text-berry";
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <Crest className="h-10 w-auto shrink-0 drop-shadow-[0_4px_8px_rgb(90_21_32/0.25)]" />
      <span className="block">
        <span className={`font-display block text-[1.2rem] font-semibold tracking-[-0.01em] ${name}`}>
          Dobra Lact
        </span>
        {!compact && (
          <span className={`type-hand mt-0.5 block text-[1.02rem] ${line}`}>din inima Transilvaniei</span>
        )}
      </span>
    </span>
  );
}

export function Drop({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 26" className={className} aria-hidden="true">
      <path d="M10 1 C10 1 1.5 11 1.5 16.5 A8.5 8.5 0 0 0 18.5 16.5 C18.5 11 10 1 10 1Z" fill="currentColor" />
      <path d="M6 16.5 A4 4 0 0 0 9 20.4" fill="none" stroke="var(--milk)" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function Heart({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden="true">
      <path
        d="M12 21 C6 16.4 1 12.8 1 7.6 C1 4 3.8 1.4 7 1.4 C9.2 1.4 11 2.7 12 4.6 C13 2.7 14.8 1.4 17 1.4 C20.2 1.4 23 4 23 7.6 C23 12.8 18 16.4 12 21Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Star({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.8 L14.9 8.6 L22.2 9.2 L16.6 14 L18.3 21.2 L12 17.4 L5.7 21.2 L7.4 14 L1.8 9.2 L9.1 8.6Z"
        fill="currentColor"
        strokeLinejoin="round"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Arrow({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Pin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 22s7-6.6 7-12.2A7 7 0 0 0 5 9.8C5 15.4 12 22 12 22Z" fill="currentColor" />
      <circle cx="12" cy="9.8" r="2.6" fill="var(--milk)" />
    </svg>
  );
}

/** Hand-drawn arrow for the handwritten notes. */
export function Squiggle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path data-draw d="M4 6 C22 4 40 12 44 26 C47 37 38 42 33 35 C28 27 44 20 56 30 C63 36 66 44 68 52" />
      <path data-draw d="M59 47 L68 53 L72 43" />
    </svg>
  );
}
