import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RETURN_SECTIONS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import ArticleSection from '../components/ui/ArticleSection';
import Figure from '../components/ui/Figure';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const chapter = chapterByPath('/return');

const RETURN_DATES = [
  {
    date: '14–15 июля 1698',
    title: 'Прощание с Веной',
    text: 'Последняя встреча с Леопольдом I. Приходит известие о бунте стрельцов.',
  },
  {
    date: '19 июля 1698',
    title: 'Отъезд из Вены',
    text: 'Поездка в Венецию отменена. Пётр спешит в Россию.',
  },
  {
    date: '30 июля 1698',
    title: 'Рава-Русская',
    text: 'Несколько дней с Августом II. Начало сближения против Швеции.',
  },
  {
    date: '25 августа 1698',
    title: 'Возвращение в Москву',
    text: 'Конец полуторалетнего отсутствия. Впереди — розыск и реформы.',
  },
];

export default function Return() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="peterRussianDress"
        imageCaption="Пётр I в русском платье"
        imageNote="Портрет конца XVII — начала XVIII века. Парадный облик царя, который он сохранял на официальных приёмах даже во время европейского путешествия."
      />

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-8">
            {RETURN_SECTIONS.map((section, index) => (
              <ArticleSection key={section.title} section={section} index={index} />
            ))}

            <Reveal className="border-l-4 border-burgundy bg-paper-light p-5 sm:p-6">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-burgundy">
                Тёмная страница
              </p>
              <p className="mt-2 font-display text-[1.35rem] leading-snug">
                Возвращение не было только праздником просвещения
              </p>
              <p className="mt-2 max-w-2xl text-[0.86rem] leading-relaxed text-muted">
                Стрелецкий розыск сопровождался массовыми казнями и ссылками. История Великого
                посольства неотделима от этой жестокой расправы — и не должна изображаться как
                безоблачное начало реформ.
              </p>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal>
                <div className="border-t border-line pt-4">
                  <p className="archive-label">Дорога домой</p>
                  <ol className="mt-4">
                    {RETURN_DATES.map((item, index) => (
                      <li key={item.date} className="relative border-l border-line pb-6 pl-5 last:pb-0">
                        <span className="absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-burgundy" />
                        <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-burgundy">
                          {String(index + 1).padStart(2, '0')} · {item.date}
                        </span>
                        <p className="mt-1 font-display text-[1.08rem] leading-snug">{item.title}</p>
                        <p className="mt-1 text-[0.76rem] leading-relaxed text-muted">{item.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <Figure
                  image={IMAGES.medalVoyage}
                  title="Медаль в память путешествия"
                  note="Медаль 1697 года работы Кристиана Вермута. Европейский интерес к поездке был зафиксирован и в медальерном искусстве."
                  ratio="4 / 5"
                  sizes="(min-width: 1024px) 28vw, 100vw"
                />
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Поворот"
              title="Неудача на юге стала началом балтийской политики"
              lead="В Раве-Русской Пётр и Август II нашли общий интерес: Швеция казалась более достижимой целью, чем Османская империя."
            />
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['1698', 'Встреча в Раве', 'Личное сближение с Августом II и обсуждение союза против Швеции.'],
              ['1699', 'Договор с Саксонией', 'Оформление союза, который станет основой Северного союза.'],
              ['1700', 'Северная война', 'Россия вступает в войну за выход к Балтийскому морю.'],
            ].map(([year, title, text]) => (
              <Reveal key={year}>
                <div className="border-t border-line pt-4">
                  <p className="font-display text-2xl text-burgundy">{year}</p>
                  <p className="mt-1 font-display text-[1.15rem]">{title}</p>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/legacy" className="link-arrow">
              Итоги и значение
              <ArrowRight size={14} />
            </Link>
            <Link to="/route" className="link-arrow">
              Вернуться к маршруту
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav currentPath="/return" />
    </>
  );
}
