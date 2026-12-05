import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ImageAsset } from '../../lib/images';

export interface LightboxItem {
  image: ImageAsset;
  title: string;
  meta?: string;
}

interface LightboxContextValue {
  open: (items: LightboxItem[], index?: number) => void;
  close: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const value = useContext(LightboxContext);
  if (!value) {
    throw new Error('useLightbox must be used inside LightboxProvider');
  }
  return value;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [index, setIndex] = useState(0);
  const closeButton = useRef<HTMLButtonElement | null>(null);

  const open = useCallback((nextItems: LightboxItem[], startIndex = 0) => {
    if (nextItems.length === 0) return;
    setItems(nextItems);
    setIndex(Math.min(Math.max(startIndex, 0), nextItems.length - 1));
  }, []);

  const close = useCallback(() => setItems([]), []);

  const isOpen = items.length > 0;
  const current = items[index];

  const goNext = useCallback(() => {
    setIndex((value) => (items.length ? (value + 1) % items.length : 0));
  }, [items.length]);

  const goPrev = useCallback(() => {
    setIndex((value) => (items.length ? (value - 1 + items.length) % items.length : 0));
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') goNext();
      if (event.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    const frame = window.requestAnimationFrame(() => closeButton.current?.focus());

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(frame);
    };
  }, [isOpen, close, goNext, goPrev]);

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {isOpen && current ? (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink text-paper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Просмотр изображения: ${current.title}`}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-paper/15 px-4 py-3 sm:px-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper/55">
                {index + 1} / {items.length}
              </span>
              <button
                ref={closeButton}
                type="button"
                onClick={close}
                className="inline-flex h-9 w-9 items-center justify-center border border-paper/25 text-paper/80 transition hover:border-paper hover:text-paper"
                aria-label="Закрыть просмотр"
              >
                <X size={16} />
              </button>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <motion.img
                key={current.image.id + String(index)}
                src={current.image.src}
                srcSet={current.image.srcSet}
                sizes="92vw"
                alt={current.image.alt}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain shadow-2xl"
              />

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/25 bg-ink/55 text-paper/80 backdrop-blur transition hover:border-paper hover:text-paper sm:left-5"
                    aria-label="Предыдущее изображение"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/25 bg-ink/55 text-paper/80 backdrop-blur transition hover:border-paper hover:text-paper sm:right-5"
                    aria-label="Следующее изображение"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              ) : null}
            </div>

            <div className="shrink-0 border-t border-paper/15 bg-ink px-4 py-4 sm:px-6 sm:py-5">
              <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <h3 className="font-display text-xl leading-tight sm:text-2xl">{current.title}</h3>
                  <p className="mt-1 text-sm text-paper/55">
                    {current.image.author}, {current.image.date}
                  </p>
                  {current.meta ? (
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-paper/70">{current.meta}</p>
                  ) : null}
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper/45">
                  <span>{current.image.license}</span>
                  <a
                    href={current.image.page}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-paper"
                  >
                    Источник <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
