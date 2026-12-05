import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PETER_QUOTES, PETER_SECTIONS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import ArticleSection from '../components/ui/ArticleSection';
import Figure from '../components/ui/Figure';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import QuoteBlock from '../components/ui/QuoteBlock';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const chapter = chapterByPath('/peter-in-europe');

const ROLES = [
  {
    title: 'Ученик',
    text: 'Работал на верфях Заандама и Амстердама, учился артиллерии в Пиллау, смотрел анатомические препараты и приборы.',
  },
  {
    title: 'Дипломат',
    text: 'Встречался с монархами и министрами, но формально не был главой посольства. Его присутствие усиливало миссию, а инкогнито усложняло этикет.',
  },
  {
    title: 'Наблюдатель',
    text: 'Изучал армии, флоты, мануфактуры, музеи и дворы. Его интересовала не мода, а устройство: как производится, управляется и работает.',
  },
];

export default function PeterInEurope() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="peterSaardam"
        imageCaption="Пётр I в Заандаме"
        imageNote="Поздняя гравюра, отражающая устойчивую легенду о царе-плотнике. Это исторический образ, а не прижизненный портрет с натуры."
      />

      <section className="border-b border-line bg-paper-deep/35">
        <div className="container-page grid gap-px bg-line sm:grid-cols-3">
          {ROLES.map((role, index) => (
            <div key={role.title} className="bg-paper px-5 py-6 sm:px-6 sm:py-7">
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-burgundy">
                0{index + 1}
              </span>
              <p className="mt-2 font-display text-[1.45rem]">{role.title}</p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{role.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {PETER_SECTIONS.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal>
                <Figure
                  image={IMAGES.peterHolland}
                  title="Пётр I в Голландии"
                  note="Иконография царя-работника, сложившаяся ещё при его жизни. Не документальная зарисовка, а образ, который закрепляла европейская печать."
                  ratio="4 / 3"
                  sizes="(min-width: 1024px) 28vw, 100vw"
                />
              </Reveal>

              <Reveal delay={0.08}>
                <div className="border border-line bg-paper-light p-5">
                  <p className="archive-label">Главное противоречие</p>
                  <p className="mt-2 font-display text-xl leading-snug">
                    Царь хотел остаться неузнанным — и одновременно не мог перестать быть царём.
                  </p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                    Инкогнито давало свободу работы, но не отменяло ни роста, ни свиты, ни
                    политического веса.
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page grid gap-px bg-line md:grid-cols-2">
          {PETER_QUOTES.map((quote) => (
            <QuoteBlock
              key={quote.source}
              text={quote.text}
              author={quote.author}
              source={quote.source}
              className="border-0 bg-paper"
            />
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Свидетельства"
              title="Как выглядела работа и как её запомнили"
              lead="Два изображения из разных традиций: поздняя легенда о царе-плотнике и гравюра, связанная с реальным визитом."
            />
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal>
              <Figure
                image={IMAGES.zaandamInterior}
                title="Домик Петра I в Заандаме"
                note="Гравюра XIX века. Сам домик сохранился и стал музеем; интерьер на гравюре — более поздняя реконструкция образа."
                ratio="16 / 11"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Figure
                image={IMAGES.wildianum}
                title="Пётр I в музее Якоба де Вильде"
                note="Гравюра около 1698 года. Мария де Вильде запечатлела визит царя в амстердамскую коллекцию редкостей."
                ratio="16 / 11"
              />
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/learning" className="link-arrow">
              Чему он учился
              <ArrowRight size={14} />
            </Link>
            <Link to="/people" className="link-arrow">
              Кто был рядом
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav currentPath="/peter-in-europe" />
    </>
  );
}
