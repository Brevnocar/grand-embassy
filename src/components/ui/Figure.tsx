import { Maximize2 } from 'lucide-react';
import type { ImageAsset } from '../../lib/images';
import { cn } from '../../lib/utils';
import SmartImage from './SmartImage';
import { useLightbox } from './Lightbox';

interface FigureProps {
  image: ImageAsset;
  title?: string;
  note?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  ratio?: string;
  caption?: boolean;
}

export default function Figure({
  image,
  title,
  note,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  className,
  ratio,
  caption = true,
}: FigureProps) {
  const { open } = useLightbox();
  const heading = title ?? image.title;

  return (
    <figure className={cn('group min-w-0', className)}>
      <button
        type="button"
        onClick={() => open([{ image, title: heading, meta: note ?? image.note }])}
        className="relative block w-full cursor-zoom-in overflow-hidden border border-line bg-paper-deep text-left"
        aria-label={`Открыть изображение: ${heading}`}
      >
        <SmartImage
          image={image}
          sizes={sizes}
          priority={priority}
          ratio={ratio}
          imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.025]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center border border-paper/45 bg-ink/45 text-paper opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 size={13} />
        </span>
      </button>

      {caption ? (
        <figcaption className="mt-3 border-t border-line pt-3">
          <span className="block font-display text-[1.05rem] leading-snug text-ink">{heading}</span>
          <span className="mt-1 block font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
            {image.author} · {image.date} · {image.license}
          </span>
          {note ? <p className="mt-2 text-sm leading-relaxed text-ink-soft/85">{note}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
