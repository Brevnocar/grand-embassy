import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { TIMELINE, type TimelineEvent } from '../../data/content';
import { IMAGES } from '../../lib/images';
import { cn } from '../../lib/utils';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';

const FILTERS = ['Все', '1695–1696', '1697', '1698', '1698–1700'] as const;

function pluralEvents(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} событие`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} события`;
  return `${count} событий`;
}

export default function Timeline() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Все');

  const events = useMemo(
    () => (filter === 'Все' ? TIMELINE : TIMELINE.filter((event) => event.year === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {FILTERS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={cn(
                'shrink-0 border px-3 py-1.5 font-mono text-[0.57rem] uppercase tracking-[0.13em] transition',
                filter === value
                  ? 'border-burgundy bg-burgundy text-paper'
                  : 'border-line text-muted hover:border-line-dark hover:text-ink',
              )}
              aria-pressed={filter === value}
            >
              {value}
            </button>
          ))}
        </div>
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">
          {pluralEvents(events.length)}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {events.map((event, index) => (
            <TimelineRow key={event.id} event={event} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function TimelineRow({ event, index }: { event: TimelineEvent; index: number }) {
  const image = event.image ? IMAGES[event.image] : null;

  return (
    <Reveal delay={Math.min(index * 0.02, 0.18)}>
      <article
        className={cn(
          'relative grid gap-4 border-b border-line py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-8',
          event.highlight && 'bg-paper-light/65',
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:block">
          <p className="display text-[1.7rem] leading-none text-burgundy sm:text-[2rem]">
            {event.year}
          </p>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted sm:mt-2">
            {event.date}
          </p>
          <p className="flex items-center gap-1 text-[0.72rem] leading-snug text-muted sm:mt-1.5">
            <MapPin size={11} className="shrink-0" />
            {event.place}
          </p>
        </div>

        <div className="min-w-0">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
            <h3 className="max-w-[28ch] font-display text-[1.22rem] leading-[1.18] sm:text-[1.5rem]">
              {event.title}
            </h3>
            <span className="shrink-0 self-start border border-line px-2 py-1 font-mono text-[0.49rem] uppercase tracking-[0.14em] text-muted">
              {event.tag}
            </span>
          </div>
          <p className="mt-2.5 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft/90">
            {event.text}
          </p>

          {image ? (
            <div className="mt-4 w-full max-w-[15rem]">
              <SmartImage
                image={image}
                ratio="16 / 9"
                sizes="240px"
                className="border border-line"
              />
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
