import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PREPARATION, PREPARATION_ROLES } from '../data/content';
import { chapterByPath } from '../lib/nav';
import ArticleSection from '../components/ui/ArticleSection';
import Figure from '../components/ui/Figure';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import { IMAGES } from '../lib/images';

const chapter = chapterByPath('/preparation');

export default function Preparation() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="lefort"
        imageCaption="Франц Лефорт"
        imageNote="Портрет кисти Михила ван Мюссера, 1698 год. Первый полномочный посол и генерал-адмирал, близкий друг царя."
      />

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {PREPARATION.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="archive-label">Состав миссии</p>
                <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line">
                  {PREPARATION_ROLES.map((role) => (
                    <div key={role.role} className="bg-paper-light p-4">
                      <p className="font-display text-[1.7rem] leading-none text-burgundy">
                        {role.value}
                      </p>
                      <p className="mt-2 font-mono text-[0.52rem] uppercase leading-snug tracking-[0.12em] text-ink">
                        {role.role}
                      </p>
                      <p className="mt-1 text-[0.68rem] leading-snug text-muted">{role.note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border border-line bg-paper-light p-5">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-copper">
                    Инкогнито
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug">Пётр Михайлов</p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                    Урядник Преображенского полка. Формально — волонтёр, фактически — царь,
                    который принимает решения.
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/35">
        <div className="container-page section-pad-sm grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <Figure
              image={IMAGES.embassyStorck}
              title="Прибытие русского посольства в Амстердам"
              note="Праздничная встреча на Амстеле 29 августа 1697 года. Картина Абрахама Сторка передаёт масштаб миссии: это не частная поездка, а государственная процессия."
              ratio="16 / 10"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="eyebrow">Масштаб</p>
            <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)]">
              Город встречал посольство как политическое событие
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
              Встречи, приёмы и церемонии были частью дипломатического языка XVII века. Даже
              инкогнито царя не отменяло того, что в Европу прибыла миссия огромной державы.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/people" className="link-arrow">
                Люди посольства
                <ArrowRight size={14} />
              </Link>
              <Link to="/route" className="link-arrow">
                Маршрут
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PageNav currentPath="/preparation" />
    </>
  );
}
