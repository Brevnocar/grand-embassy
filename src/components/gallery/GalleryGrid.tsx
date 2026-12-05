import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { GALLERY, type GalleryItem } from '../../data/content';
import { IMAGES } from '../../lib/images';
import { cn } from '../../lib/utils';
import SmartImage from '../ui/SmartImage';
import { useLightbox } from '../ui/Lightbox';

const CATEGORIES = ['Все', 'Пётр', 'Города', 'Корабли', 'Документы', 'Люди'] as const;

export default function GalleryGrid() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Все');
  const { open } = useLightbox();

  const items = useMemo(
    () => (category === 'Все' ? GALLERY : GALLERY.filter((item) => item.category === category)),
    [category],
  );

  const lightboxItems = useMemo(
    () =>
      items.map((item) => {
        const image = IMAGES[item.image];
        return { image, title: item.title, meta: image.note };
      }),
    [items],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {CATEGORIES.map((value) => {
            const count =
              value === 'Все'
                ? GALLERY.length
                : GALLERY.filter((item) => item.category === value).length;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 border px-3 py-1.5 font-mono text-[0.57rem] uppercase tracking-[0.13em] transition',
                  category === value
                    ? 'border-burgundy bg-burgundy text-paper'
                    : 'border-line text-muted hover:border-line-dark hover:text-ink',
                )}
                aria-pressed={category === value}
              >
                {value}
                <span className={category === value ? 'text-paper/55' : 'text-faint'}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">
          {items.length} изображений
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {items.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              onOpen={() => open(lightboxItems, index)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const image = IMAGES[item.image];
  const ratio = image.width / image.height < 0.72 ? '4 / 5' : undefined;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group mb-5 block w-full break-inside-avoid text-left"
      aria-label={`Открыть изображение: ${item.title}`}
    >
      <div className="relative overflow-hidden border border-line bg-paper-deep">
        <SmartImage
          image={image}
          ratio={ratio}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute left-3 top-3 border border-paper/30 bg-ink/40 px-2 py-1 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-paper/85 backdrop-blur-sm">
          {item.category}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center border border-paper/40 bg-ink/40 text-paper opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 size={13} />
        </span>
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-3 border-b border-line pb-2">
        <span className="font-display text-[0.98rem] leading-snug">{item.title}</span>
        <span className="shrink-0 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">
          {image.date}
        </span>
      </div>
    </button>
  );
}
