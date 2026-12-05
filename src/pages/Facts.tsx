import { Plus } from 'lucide-react';
import { FACTS, GLOSSARY, MYTHS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const chapter = chapterByPath('/facts');

export default function Facts() {
  return (
    <>
      <PageHero chapter={chapter} />

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Короткие сюжеты"
              title="Двенадцать деталей, которые оживляют историю"
              lead="Рост царя, счёт за разорённый сад, медаль, флот и два года перемирия — детали, которые не помещаются в краткий пересказ."
            />
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {FACTS.map((fact, index) => (
              <Reveal key={fact.title} delay={Math.min(index * 0.03, 0.2)}>
                <article className="border-t border-line pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-burgundy">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="border border-line px-2 py-0.5 font-mono text-[0.46rem] uppercase tracking-[0.13em] text-muted">
                      {fact.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.3rem] leading-tight">{fact.title}</h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{fact.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Мифы"
              title="Что история не подтверждает"
              lead="Шесть распространённых упрощений — и то, что известно исследователям."
            />
          </Reveal>

          <div className="mt-8 border-t border-line">
            {MYTHS.map((item, index) => (
              <Reveal key={item.myth} delay={Math.min(index * 0.03, 0.15)}>
                <details className="group border-b border-line py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.15em] text-burgundy">
                        Миф {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-1.5 block font-display text-[1.18rem] leading-snug sm:text-[1.35rem]">
                        {item.myth}
                      </span>
                    </span>
                    <Plus
                      size={18}
                      className="mt-1 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45 group-open:text-burgundy"
                    />
                  </summary>
                  <div className="mt-4 grid gap-2 border-l-2 border-forest pl-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.13em] text-forest">
                      На самом деле
                    </span>
                    <p className="max-w-3xl text-[0.86rem] leading-relaxed text-ink-soft">
                      {item.truth}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Словарь"
              title="Восемь слов, без которых не разобраться"
              lead="Краткие определения для чтения документов и музейных подписей."
            />
          </Reveal>

          <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {GLOSSARY.map((item) => (
              <div key={item.term} className="bg-paper p-5 sm:p-6">
                <dt className="font-display text-[1.15rem] text-forest">{item.term}</dt>
                <dd className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-3xl border-l-2 border-copper pl-4 text-[0.8rem] leading-relaxed text-muted">
            Проверка фактов: спорные сюжеты (встреча с Ньютоном, степень участия Петра в
            строительстве фрегата, точное число участников) в этом проекте сопровождаются
            оговорками. Мы не превращаем легенду в доказанный факт.
          </p>
        </div>
      </section>

      <PageNav currentPath="/facts" />
    </>
  );
}
