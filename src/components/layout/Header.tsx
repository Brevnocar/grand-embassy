import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { LayoutGrid } from 'lucide-react';
import { chapterByPath } from '../../lib/nav';
import { cn } from '../../lib/utils';
import Seal from '../ui/Seal';
import ArchiveMenu from './ArchiveMenu';

const PRIMARY = [
  { path: '/background', label: 'Предпосылки' },
  { path: '/route', label: 'Маршрут' },
  { path: '/diplomacy', label: 'Переговоры' },
  { path: '/learning', label: 'Опыт' },
  { path: '/legacy', label: 'Итоги' },
];

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const current = chapterByPath(location.pathname);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-paper/92 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-[4.5rem] lg:gap-6">
          <Link to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <Seal className="h-8 w-8 shrink-0 text-burgundy transition-transform duration-700 group-hover:rotate-[8deg] sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
            <span className="min-w-0">
              <span className="block truncate font-display text-[0.7rem] font-bold uppercase leading-none tracking-[0.04em] sm:text-[0.9rem] sm:tracking-[0.07em] lg:text-[0.95rem]">
                Великое посольство
              </span>
              <span className="mt-1 block truncate font-mono text-[0.46rem] uppercase tracking-[0.12em] text-muted sm:text-[0.53rem] sm:tracking-[0.18em]">
                Европа · 1697–1698
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Основные разделы">
            {PRIMARY.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'relative py-2 font-mono text-[0.61rem] uppercase tracking-[0.15em] transition-colors',
                    active ? 'text-burgundy' : 'text-ink-soft hover:text-burgundy',
                  )}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-burgundy" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <Link
              to="/quiz"
              className="hidden items-center gap-2 font-mono text-[0.61rem] uppercase tracking-[0.15em] text-ink-soft transition hover:text-burgundy md:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
              Викторина
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 border border-ink/25 px-2.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] transition hover:border-ink hover:bg-ink hover:text-paper sm:px-3 sm:text-[0.6rem]"
              aria-expanded={menuOpen}
              aria-label="Открыть содержание архива"
            >
              <LayoutGrid size={14} />
              <span className="hidden sm:inline">Все разделы</span>
              <span className="sm:hidden">Разделы</span>
            </button>
          </div>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 block h-[2px] w-full origin-left bg-burgundy"
        />

        <span className="sr-only" aria-live="polite">
          {current.title}
        </span>
      </header>

      <ArchiveMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
