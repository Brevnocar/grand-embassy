import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Chapter } from '../../data/content';
import { IMAGES, type ImageKey } from '../../lib/images';
import Figure from './Figure';
import Reveal from './Reveal';
import Seal from './Seal';

interface PageHeroProps {
  chapter: Chapter;
  image?: ImageKey;
  imageCaption?: string;
  imageNote?: string;
  lead?: string;
  children?: ReactNode;
}

export default function PageHero({
  chapter,
  image,
  imageCaption,
  imageNote,
  lead,
  children,
}: PageHeroProps) {
  const asset = image ? IMAGES[image] : null;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="chapter-mark pointer-events-none absolute -right-4 top-0 select-none text-[clamp(10rem,28vw,28rem)] opacity-60"
      >
        {chapter.number}
      </div>

      <div className="container-page relative grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-20">
        <div className="flex flex-col justify-center lg:col-span-7">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
              <Link to="/" className="transition hover:text-burgundy">
                Архив
              </Link>
              <span className="h-px w-6 bg-line-dark" />
              <span>Раздел {chapter.number}</span>
              <span className="h-px w-6 bg-line-dark" />
              <span className="text-burgundy">{chapter.label}</span>
            </div>

            <h1 className="display max-w-[15ch] text-[clamp(2.55rem,6.2vw,6rem)] text-ink">
              {chapter.title}
            </h1>

            <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg">
              {lead ?? chapter.description}
            </p>

            {children ? <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div> : null}
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.12} className="relative">
            {asset ? (
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-2.5 -top-2.5 h-full w-full border border-copper/45 sm:-left-3.5 sm:-top-3.5"
                />
                <Figure
                  image={asset}
                  title={imageCaption ?? asset.title}
                  note={imageNote}
                  ratio={asset.landscape ? '16 / 10' : '4 / 5'}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  priority
                  className="relative"
                />
              </div>
            ) : (
              <div className="relative flex min-h-[280px] flex-col justify-between border border-line bg-paper-light p-6 sm:min-h-[340px] sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="archive-label">Материалы раздела</span>
                  <Seal className="h-10 w-10 text-burgundy" />
                </div>
                <div>
                  <p className="chapter-mark text-[clamp(4rem,10vw,7rem)] leading-[0.75]">
                    {chapter.number}
                  </p>
                  <p className="mt-5 font-display text-2xl leading-tight">{chapter.label}</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    Собрано по документам, публикациям и музейным собраниям, перечисленным в
                    приложении.
                  </p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
