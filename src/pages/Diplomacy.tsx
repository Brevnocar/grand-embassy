import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DIPLOMACY, DIPLOMACY_TABLE } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import ArticleSection from '../components/ui/ArticleSection';
import Figure from '../components/ui/Figure';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { cn } from '../lib/utils';

const chapter = chapterByPath('/diplomacy');

function resultTone(result: string): string {
  if (result.startsWith('Не')) return 'border-burgundy/30 bg-burgundy/[0.08] text-burgundy';
  if (result.startsWith('Частично') || result.startsWith('Наметилось'))
    return 'border-copper/40 bg-copper/[0.08] text-copper';
  return 'border-forest/30 bg-forest/[0.08] text-forest';
}

const FAILURES = [
  {
    title: 'Интересы разошлись',
    text: 'Австрия и Венеция хотели мира, чтобы развязать руки для войны за испанское наследство. Россия хотела продолжать войну на юге.',
  },
  {
    title: 'Англия и Голландия не воевали',
    text: 'Морские державы были заинтересованы в торговле, а не в новой кампании против Османской империи.',
  },
  {
    title: 'Россия не могла предложить достаточно',
    text: 'У Петра не было ни денег, ни флота, ни гарантий, которые изменили бы расчёт европейских дворов.',
  },
];

export default function Diplomacy() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="vienna"
        imageCaption="Панорама Вены"
        imageNote="Гравюра начала XVII века. В июне 1698 года Пётр вёл здесь переговоры с императором Леопольдом I — уже понимая, что союзники идут к миру."
      />

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {DIPLOMACY.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal>
                <Figure
                  image={IMAGES.leopold}
                  title="Император Леопольд I"
                  note="Принял Петра в Вене, но не стал менять курс: Австрия уже готовилась к мирному конгрессу с Османской империей."
                  ratio="4 / 5"
                  sizes="(min-width: 1024px) 28vw, 100vw"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <div className="border border-line bg-paper-light p-5">
                  <p className="archive-label">Итог переговоров</p>
                  <p className="mt-2 font-display text-2xl leading-tight text-burgundy">
                    Главная цель не достигнута
                  </p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                    Широкого антитурецкого союза не возникло. На Карловицком конгрессе Возницын
                    добился лишь двухлетнего перемирия.
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Баланс"
              title="Что просили и что получили"
              lead="Шесть задач миссии и их реальный результат — без округления в пользу успеха."
            />
          </Reveal>

          <div className="mt-8 border border-line bg-paper-light">
            <div className="hidden grid-cols-[1.2fr_0.5fr_1.3fr] gap-4 border-b border-line px-5 py-3 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted sm:grid">
              <span>Задача</span>
              <span>Результат</span>
              <span>Комментарий</span>
            </div>
            {DIPLOMACY_TABLE.map((row) => (
              <div
                key={row.goal}
                className="grid gap-2 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[1.2fr_0.5fr_1.3fr] sm:items-start sm:gap-4"
              >
                <p className="font-display text-[1.02rem] leading-snug">{row.goal}</p>
                <span
                  className={cn(
                    'inline-flex w-fit border px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em]',
                    resultTone(row.result),
                  )}
                >
                  {row.result}
                </span>
                <p className="text-[0.8rem] leading-relaxed text-muted">{row.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-page section-pad">
          <Reveal>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-copper">
              Почему не получилось
            </p>
            <h2 className="display mt-3 max-w-3xl text-[clamp(1.9rem,4vw,3.5rem)]">
              Европа считала иначе — и это было сильнее аргументов Петра
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-px bg-paper/15 md:grid-cols-3">
            {FAILURES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full bg-forest p-5 sm:p-6">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-copper">
                    0{index + 1}
                  </span>
                  <p className="mt-2 font-display text-xl leading-snug">{item.title}</p>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/return" className="link-arrow text-copper">
              Как изменился курс
              <ArrowRight size={14} />
            </Link>
            <Link to="/legacy" className="link-arrow text-copper">
              Итоги посольства
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav currentPath="/diplomacy" />
    </>
  );
}
