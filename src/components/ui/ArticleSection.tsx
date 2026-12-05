import type { ContentSection } from '../../data/content';
import Reveal from './Reveal';

interface ArticleSectionProps {
  section: ContentSection;
  index: number;
}

export default function ArticleSection({ section, index }: ArticleSectionProps) {
  return (
    <Reveal className="grid gap-5 border-t border-line pt-8 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4 lg:col-span-3">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-burgundy">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-2 max-w-[22ch] font-display text-[1.55rem] leading-[1.12] sm:text-[1.75rem]">
          {section.title}
        </h3>
      </div>

      <div className="min-w-0 md:col-span-8 lg:col-span-9">
        <div className="max-w-3xl space-y-4 text-[0.98rem] leading-[1.75] text-ink-soft sm:text-[1.02rem]">
          {section.text.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        {section.note ? (
          <aside className="mt-5 max-w-3xl border-l-2 border-copper bg-paper-light px-4 py-3 text-[0.86rem] leading-relaxed text-muted">
            <span className="mr-2 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-copper">
              Примечание
            </span>
            {section.note}
          </aside>
        ) : null}
      </div>
    </Reveal>
  );
}
