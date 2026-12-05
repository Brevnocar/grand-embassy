import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { HOME_CHAPTERS } from '../../data/content';
import { chapterByPath } from '../../lib/nav';
import { cn } from '../../lib/utils';
import Seal from '../ui/Seal';

interface ArchiveMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function ArchiveMenu({ open, onClose }: ArchiveMenuProps) {
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const current = chapterByPath(window.location.hash.replace(/^#/, '') || '/');

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    const frame = window.requestAnimationFrame(() => closeButton.current?.focus());

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(frame);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-paper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Содержание архива"
        >
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-full flex-col"
          >
            <div className="border-b border-line">
              <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
                <div className="flex min-w-0 items-center gap-3">
                  <Seal className="h-9 w-9 shrink-0 text-burgundy" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold uppercase tracking-[0.08em]">
                      Великое посольство
                    </p>
                    <p className="mt-0.5 font-mono text-[0.53rem] uppercase tracking-[0.2em] text-muted">
                      Содержание архива
                    </p>
                  </div>
                </div>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 border border-ink/25 px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.15em] transition hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <X size={14} />
                  Закрыть
                </button>
              </div>
            </div>

            <div className="container-page flex-1 py-9 sm:py-12 lg:py-14">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">Навигация</p>
                  <h2 className="display mt-3 text-[clamp(2.1rem,5vw,4rem)]">Разделы архива</h2>
                </div>
                <p className="max-w-xs text-sm leading-relaxed text-muted sm:text-right">
                  Тринадцать сюжетов и приложение с источниками. Начните с карты или выберите
                  интересующий эпизод.
                </p>
              </div>

              <div className="mt-8 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
                {HOME_CHAPTERS.map((chapter) => {
                  const active = chapter.path === current.path;
                  return (
                    <Link
                      key={chapter.path}
                      to={chapter.path}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group flex min-w-0 gap-4 border-b border-line py-5 pr-4 transition-colors sm:pr-8',
                        active ? 'bg-paper-light' : 'hover:bg-paper-light/70',
                      )}
                    >
                      <span
                        className={cn(
                          'w-7 shrink-0 pt-1 font-mono text-[0.62rem] tracking-[0.12em]',
                          active ? 'text-burgundy' : 'text-muted',
                        )}
                      >
                        {chapter.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-3">
                          <span className="font-display text-[1.18rem] leading-snug transition-colors group-hover:text-burgundy">
                            {chapter.title}
                          </span>
                          <ArrowUpRight
                            size={15}
                            className="mt-1 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </span>
                        <span className="mt-1 block text-[0.76rem] leading-snug text-muted">
                          {chapter.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-line">
              <div className="container-page flex flex-col gap-2 py-5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
                <span>1697–1698 · Европейское путешествие Петра I</span>
                <span>Изображения: общественное достояние и Creative Commons</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
