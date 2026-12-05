import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BACKGROUND, BACKGROUND_REASONS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import ArticleSection from '../components/ui/ArticleSection';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import Seal from '../components/ui/Seal';

const chapter = chapterByPath('/background');

const CONTEXT = [
  { year: '1686', title: 'Священная лига', text: 'Россия присоединяется к союзу против Османской империи.' },
  { year: '1695–1696', title: 'Азовские походы', text: 'Азов взят, начато строительство флота, но выхода к морю нет.' },
  { year: '1697', title: 'Великое посольство', text: 'Поиск союзников, специалистов и нового знания о Европе.' },
];

export default function Background() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="routeMap1699"
        imageCaption="Маршруты Петра I по Европе"
        imageNote="Гравюра около 1699 года. Историческая схема, а не точная карта: она показывает общий размах путешествия."
      />

      <section className="border-b border-line bg-paper-deep/35">
        <div className="container-page grid gap-px bg-line sm:grid-cols-3">
          {CONTEXT.map((item) => (
            <div key={item.year} className="bg-paper px-5 py-6 sm:px-6">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-burgundy">
                {item.year}
              </p>
              <p className="mt-2 font-display text-xl">{item.title}</p>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {BACKGROUND.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}

            <Reveal className="border-t border-line pt-8">
              <div className="flex flex-col gap-4 bg-forest p-6 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-copper">
                    Следующий вопрос
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight">
                    Кто именно отправился в Европу?
                  </p>
                </div>
                <Link
                  to="/preparation"
                  className="inline-flex shrink-0 items-center gap-2 border border-paper/30 px-4 py-3 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-paper transition hover:border-paper hover:bg-paper/10"
                >
                  Состав посольства
                  <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center justify-between">
                  <p className="archive-label">Шесть причин</p>
                  <Seal className="h-9 w-9 text-burgundy" />
                </div>
                <ol className="mt-4 border-t border-line">
                  {BACKGROUND_REASONS.map((reason, index) => (
                    <li key={reason.title} className="border-b border-line py-4">
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-burgundy">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="mt-1 font-display text-[1.12rem] leading-snug">{reason.title}</p>
                      <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">{reason.text}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-l-2 border-copper pl-4 text-[0.78rem] leading-relaxed text-muted">
                  Официальная цель и личный интерес царя не совпадали полностью. Это важно для
                  понимания всей поездки.
                </p>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <PageNav currentPath="/background" />
    </>
  );
}
