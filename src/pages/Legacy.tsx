import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEGACY_RESULTS, LEGACY_SECTIONS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import ArticleSection from '../components/ui/ArticleSection';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { cn } from '../lib/utils';

const chapter = chapterByPath('/legacy');

const TONES: Record<string, string> = {
  burgundy: 'border-burgundy/35 bg-burgundy/5 text-burgundy',
  forest: 'border-forest/35 bg-forest/5 text-forest',
  copper: 'border-copper/40 bg-copper/5 text-copper',
  ink: 'border-ink/25 bg-ink/5 text-ink',
};

export default function Legacy() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="medalVoyage"
        imageCaption="Медаль в память первого путешествия Петра I"
        imageNote="Медаль 1697 года. Память о поездке закреплялась не только указами, но и образами, которые заказывали при европейских дворах."
      />

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Баланс"
              title="Что действительно изменилось"
              lead="Четыре разных итога: то, что не удалось, то, что получилось, то, что повернуло курс, и то, что только началось."
            />
          </Reveal>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {LEGACY_RESULTS.map((result) => (
              <div key={result.title} className="bg-paper p-5 sm:p-6">
                <span
                  className={cn(
                    'inline-flex border px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em]',
                    TONES[result.tone] ?? TONES.ink,
                  )}
                >
                  {result.title}
                </span>
                <p className="mt-4 font-display text-[1.15rem] leading-snug">{result.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-8 lg:col-span-8">
              {LEGACY_SECTIONS.map((section, index) => (
                <ArticleSection key={section.title} section={section} index={index} />
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <Reveal>
                  <div className="border border-line bg-paper-light p-5 sm:p-6">
                    <p className="archive-label">Коротко</p>
                    <p className="mt-3 font-display text-[1.55rem] leading-tight">
                      Главная цель не достигнута. Школа — пройдена. Курс — изменён.
                    </p>
                    <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">
                      Посольство не создало антитурецкий союз и не обеспечило выход к Чёрному морю.
                      Но оно дало Петру опыт, специалистов и новое направление политики.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="border-l-2 border-copper bg-paper-light p-5">
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-copper">
                      Цена
                    </p>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                      Реформы проводились сверху, требовали огромных средств и сопровождались
                      насилием. Оценивать посольство только как «прогресс» — значит не видеть этой
                      стороны.
                    </p>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <div className="border border-line bg-paper-light p-6 sm:p-10">
              <p className="eyebrow">Итог</p>
              <p className="mt-4 max-w-4xl font-display text-[clamp(1.4rem,2.8vw,2.3rem)] leading-snug">
                Великое посольство было дипломатической неудачей с долгими последствиями: оно не
                принесло союза, но принесло опыт, людей и понимание того, куда двигаться дальше.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                <Link to="/facts" className="link-arrow">
                  Мифы и детали
                  <ArrowRight size={14} />
                </Link>
                <Link to="/quiz" className="link-arrow">
                  Проверить себя
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PageNav currentPath="/legacy" />
    </>
  );
}
