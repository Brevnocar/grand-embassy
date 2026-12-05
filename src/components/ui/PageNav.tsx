import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NAV, SOURCES_CHAPTER } from '../../data/content';

const ALL = [...NAV, SOURCES_CHAPTER];

export default function PageNav({ currentPath }: { currentPath: string }) {
  const index = ALL.findIndex((chapter) => chapter.path === currentPath);
  if (index === -1) return null;

  const previous = ALL[(index - 1 + ALL.length) % ALL.length];
  const next = ALL[(index + 1) % ALL.length];

  return (
    <nav className="border-t border-line" aria-label="Навигация между разделами">
      <div className="container-page grid sm:grid-cols-2">
        <Link
          to={previous.path}
          className="group flex items-center gap-5 border-b border-line py-8 pr-6 transition hover:bg-paper-light sm:border-b-0 sm:border-r sm:py-12"
        >
          <ArrowLeft
            size={20}
            className="shrink-0 text-burgundy transition-transform duration-500 group-hover:-translate-x-1.5"
          />
          <span className="min-w-0">
            <span className="archive-label block">Предыдущий раздел</span>
            <span className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-[0.65rem] text-burgundy">{previous.number}</span>
              <span className="font-display text-lg leading-tight sm:text-xl">{previous.title}</span>
            </span>
          </span>
        </Link>

        <Link
          to={next.path}
          className="group flex items-center justify-between gap-5 py-8 pl-0 transition hover:bg-paper-light sm:py-12 sm:pl-6 sm:text-right"
        >
          <span className="min-w-0 sm:order-1">
            <span className="archive-label block">Следующий раздел</span>
            <span className="mt-1.5 flex items-baseline gap-2 sm:justify-end">
              <span className="font-mono text-[0.65rem] text-burgundy">{next.number}</span>
              <span className="font-display text-lg leading-tight sm:text-xl">{next.title}</span>
            </span>
          </span>
          <ArrowRight
            size={20}
            className="shrink-0 text-burgundy transition-transform duration-500 group-hover:translate-x-1.5 sm:order-2"
          />
        </Link>
      </div>
    </nav>
  );
}
