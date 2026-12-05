import { cn } from '../../lib/utils';

interface MonogramProps {
  initials: string;
  className?: string;
  label?: string;
}

export default function Monogram({ initials, className, label = 'Архив' }: MonogramProps) {
  return (
    <div
      className={cn(
        'relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-paper-deep',
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-3 border border-line-dark/60" />
      <div className="absolute inset-x-3 top-3 h-px bg-line-dark/40" />
      <span className="font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-none text-forest/85">
        {initials}
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[0.48rem] uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
      <span className="absolute bottom-3 right-4 font-mono text-[0.48rem] uppercase tracking-[0.2em] text-muted">
        1697
      </span>
    </div>
  );
}
