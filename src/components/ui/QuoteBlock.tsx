import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface QuoteBlockProps {
  text: string;
  author: string;
  source?: string;
  tone?: 'light' | 'dark';
  className?: string;
  children?: ReactNode;
}

export default function QuoteBlock({
  text,
  author,
  source,
  tone = 'light',
  className,
}: QuoteBlockProps) {
  return (
    <blockquote
      className={cn(
        'relative overflow-hidden px-6 py-9 sm:px-10 sm:py-12',
        tone === 'dark'
          ? 'bg-forest text-paper'
          : 'border border-line bg-paper-light text-ink',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-3 top-0 select-none font-display text-[7rem] leading-none sm:left-5 sm:text-[9rem]',
          tone === 'dark' ? 'text-copper/45' : 'text-copper/25',
        )}
      >
        “
      </span>
      <p className="relative font-display text-[clamp(1.3rem,2.5vw,2.05rem)] italic leading-snug">
        {text}
      </p>
      <footer
        className={cn(
          'mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.15em]',
          tone === 'dark' ? 'text-paper/50' : 'text-muted',
        )}
      >
        <span className={tone === 'dark' ? 'text-paper/80' : 'text-ink'}>{author}</span>
        {source ? <span aria-hidden="true">·</span> : null}
        {source ? <span>{source}</span> : null}
      </footer>
    </blockquote>
  );
}
