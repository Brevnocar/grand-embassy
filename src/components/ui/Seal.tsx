interface SealProps {
  className?: string;
}

export default function Seal({ className }: SealProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle
        cx="32"
        cy="32"
        r="26.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeDasharray="1 2.6"
      />
      <circle cx="32" cy="32" r="22.6" fill="none" stroke="currentColor" strokeWidth="0.35" />
      <text
        x="32"
        y="31.5"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="16.5"
        fontWeight="700"
        letterSpacing="-0.6"
        fill="currentColor"
      >
        ВП
      </text>
      <text
        x="32"
        y="41.5"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="4.2"
        letterSpacing="1.5"
        fill="currentColor"
      >
        1697
      </text>
    </svg>
  );
}
