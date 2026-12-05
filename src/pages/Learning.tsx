import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEARNING, LEARNING_CARDS, PETER_QUOTES } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import ArticleSection from '../components/ui/ArticleSection';
import Figure from '../components/ui/Figure';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import QuoteBlock from '../components/ui/QuoteBlock';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const chapter = chapterByPath('/learning');

export default function Learning() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="shipyard"
        imageCaption="Адмиралтейская верфь в Амстердаме"
        imageNote="Картина Людольфа Бакхёйзена, 1655–1660. Пётр работал на верфи Ост-Индской компании, но изображение передаёт масштаб голландского судостроения."
      />

      <section className="border-b border-line bg-paper-deep/35">
        <div className="container-page grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_CARDS.map((card, index) => (
            <div key={card.title} className="bg-paper px-5 py-6 sm:px-6">
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-burgundy">
                0{index + 1}
              </span>
              <p className="mt-2 font-display text-[1.35rem]">{card.title}</p>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {LEARNING.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal>
                <Figure
                  image={IMAGES.deptfordPlan}
                  title="План Дептфордской верфи"
                  note="План Пьера-Шарля Кано, 1755 год. Составлен позже, но показывает устройство королевской верфи, где Пётр работал в 1698 году."
                  ratio="4 / 3"
                  sizes="(min-width: 1024px) 28vw, 100vw"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <div className="border border-line bg-paper-light p-5">
                  <p className="archive-label">Практический результат</p>
                  <p className="mt-2 font-display text-xl leading-snug">
                    Не готовый флот, а люди, чертежи и понимание производства
                  </p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                    На русскую службу приглашали мастеров, офицеров, инженеров и врачей. Точные
                    цифры в источниках расходятся, но речь идёт о сотнях специалистов.
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad-sm grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <Figure
              image={IMAGES.practiceFight}
              title="Учебный бой флота в честь Петра I"
              note="Манёвры на Эй 1 сентября 1697 года. Морской музей, Амстердам. Для царя это было не развлечение, а наглядный урок организации флота."
              ratio="16 / 10"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="eyebrow">Аттестат</p>
            <QuoteBlock
              text={PETER_QUOTES[0].text}
              author={PETER_QUOTES[0].author}
              source={PETER_QUOTES[0].source}
              className="mt-4"
            />
            <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
              Аттестат не делал царя профессиональным артиллеристом. Он фиксировал серьёзность
              занятий и готовность учиться наравне с другими.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Наследие знаний"
              title="Что из этого выросло"
              lead="Поездка не изменила Россию за год. Но она дала направление и людей, которые начали работать."
            />
          </Reveal>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Флот', 'Балтийский флот и новые верфи выросли уже после посольства.'],
              ['Школы', 'Навигацкая школа и переводы книг стали частью нового образования.'],
              ['Музей', 'Кунсткамера выросла из интереса царя к коллекциям и науке.'],
              ['Люди', 'Иностранные мастера должны были не только работать, но и учить русских.'],
            ].map(([title, text]) => (
              <div key={title} className="bg-paper p-5 sm:p-6">
                <p className="font-display text-xl text-burgundy">{title}</p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/return" className="link-arrow">
              Возвращение и реформы
              <ArrowRight size={14} />
            </Link>
            <Link to="/legacy" className="link-arrow">
              Историческое значение
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav currentPath="/learning" />
    </>
  );
}
