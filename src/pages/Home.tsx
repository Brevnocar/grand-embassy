import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import {
  GALLERY,
  HOME_CHAPTERS,
  HOME_INTRO,
  HOME_QUOTE,
  HOME_ROUTE_LINE,
  ROUTE_STOPS,
  TIMELINE,
} from '../data/content';
import { IMAGES } from '../lib/images';
import Figure from '../components/ui/Figure';
import Reveal from '../components/ui/Reveal';
import Seal from '../components/ui/Seal';
import SectionHeading from '../components/ui/SectionHeading';
import SmartImage from '../components/ui/SmartImage';
import StatGrid from '../components/ui/StatGrid';
import RouteMap from '../components/route/RouteMap';

const QUESTIONS = [
  {
    number: '01',
    title: 'Зачем поехали?',
    text: 'Сохранить антитурецкий союз, найти специалистов и увидеть, как устроена Европа.',
    to: '/background',
    link: 'Предпосылки',
  },
  {
    number: '02',
    title: 'Кто отправился?',
    text: 'Около 250 человек, три посла и царь под именем урядника Петра Михайлова.',
    to: '/preparation',
    link: 'Подготовка',
  },
  {
    number: '03',
    title: 'Что получилось?',
    text: 'Союз не сложился, но появились мастера, приборы, знания и новый политический расчёт.',
    to: '/diplomacy',
    link: 'Переговоры',
  },
  {
    number: '04',
    title: 'Что изменилось?',
    text: 'Вектор политики повернулся от Чёрного моря к Балтике, а реформы получили ускорение.',
    to: '/legacy',
    link: 'Итоги',
  },
];

const KEY_STOPS = ['moscow', 'amsterdam', 'london', 'vienna'];

const GALLERY_PREVIEW = ['embassyStorck', 'peterHolland', 'deptfordMaclise'] as const;

export default function Home() {
  const reduce = useReducedMotion();
  const highlights = TIMELINE.filter((event) => event.highlight);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(27,25,21,0.055) 1px, transparent 1px)',
            backgroundSize: 'calc(100% / 12) 100%',
          }}
        />

        <div className="container-page relative pt-6 sm:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4 font-mono text-[0.53rem] uppercase tracking-[0.16em] text-muted sm:text-[0.57rem]">
            <span>Российское царство · 1697–1698</span>
            <span className="hidden sm:inline">Исторический архив · выпуск 04</span>
            <span>Европа · восемь государств и владений</span>
          </div>
        </div>

        <div className="container-page relative grid gap-10 pb-12 pt-9 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow">Дипломатия · путешествие · реформы</p>

              <h1 className="mt-5 text-[clamp(3.15rem,9.2vw,8.8rem)]">
                <span className="display block text-ink">Великое</span>
                <span className="display-soft mt-1 block pl-[0.05em] italic text-forest">
                  посольство
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg">
                {HOME_INTRO.lead}
              </p>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
                {HOME_INTRO.secondary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  to="/route"
                  className="group inline-flex items-center gap-3 bg-burgundy px-5 py-3.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper transition hover:bg-burgundy-deep"
                >
                  Начать с маршрута
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  />
                </Link>
                <a href="#intro" className="link-arrow">
                  О чём этот архив
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                <span>9 марта 1697</span>
                <span className="h-px w-8 bg-line-dark" />
                <span>25 августа 1698</span>
                <span className="hidden h-px w-8 bg-line-dark sm:block" />
                <span className="hidden sm:block">Москва — Европа — Москва</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[420px] lg:ml-auto lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -left-2.5 -top-2.5 h-full w-full border border-copper/50 sm:-left-4 sm:-top-4"
              />
              <div className="relative border border-line bg-paper-light p-2.5 shadow-[0_30px_80px_-50px_rgba(27,25,21,0.55)]">
                <SmartImage
                  image={IMAGES.peterKneller}
                  ratio="4 / 5"
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  priority
                />
                <div className="flex items-end justify-between gap-3 px-1 pb-1 pt-3">
                  <div>
                    <p className="font-display text-[1.05rem] leading-none">Пётр I</p>
                    <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                      Годфри Кнеллер · Лондон, 1698
                    </p>
                  </div>
                  <Seal className="h-9 w-9 shrink-0 text-burgundy" />
                </div>
              </div>
              <p className="mt-4 text-right font-mono text-[0.52rem] uppercase tracking-[0.18em] text-muted">
                Портрет написан во время посольства
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative border-t border-line">
          <div className="container-page no-scrollbar flex items-center gap-3 overflow-x-auto py-4">
            {HOME_ROUTE_LINE.map((city, index) => (
              <div key={`${city}-${index}`} className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.15em] text-ink-soft">
                  {city}
                </span>
                {index < HOME_ROUTE_LINE.length - 1 ? (
                  <span className="h-px w-6 bg-line-dark sm:w-10" aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="intro" className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Пролог</p>
              <h2 className="display mt-4 max-w-md text-[clamp(2rem,4vw,3.4rem)]">
                Не туристическая поездка, а государственная экспедиция
              </h2>
              <div className="mt-7 flex items-center gap-4">
                <Seal className="h-14 w-14 text-burgundy" />
                <div className="font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  <p>Архив № 04</p>
                  <p>Великое посольство</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <p className="drop-cap text-[1.02rem] leading-[1.8] text-ink-soft sm:text-[1.08rem]">
                {HOME_INTRO.lead}
              </p>
              <p className="mt-5 max-w-3xl text-[0.98rem] leading-[1.8] text-muted sm:text-[1.02rem]">
                {HOME_INTRO.secondary}
              </p>
              <div className="mt-8">
                <StatGrid />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/45">
        <div className="container-page section-pad-sm">
          <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
            {QUESTIONS.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.05}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col bg-paper p-6 transition-colors duration-300 hover:bg-paper-light sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-burgundy">
                      {item.number}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burgundy"
                    />
                  </div>
                  <h3 className="mt-8 font-display text-[1.5rem] leading-tight">{item.title}</h3>
                  <p className="mt-3 flex-1 text-[0.86rem] leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-6 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-soft">
                    {item.link}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="География"
              title="Путь, который изменил направление политики"
              lead="Схематическая карта Европы и четырнадцать остановок — от Москвы до Вены и обратно."
            />
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-8">
              <div className="border border-line bg-paper-light p-2.5 sm:p-3">
                <RouteMap stops={ROUTE_STOPS} />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-1 pb-0.5 pt-3">
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted">
                    <span className="sm:hidden">Прокрутите карту · схема</span>
                    <span className="hidden sm:inline">Схема · не для навигации</span>
                  </p>
                  <Link to="/route" className="link-arrow">
                    Открыть интерактивную карту
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-4">
              <Reveal delay={0.08}>
                <div className="border-t border-line pt-4">
                  <p className="archive-label">Ключевые точки</p>
                  <ul className="mt-3">
                    {KEY_STOPS.map((id) => {
                      const stop = ROUTE_STOPS.find((item) => item.id === id);
                      if (!stop) return null;
                      return (
                        <li key={id} className="border-b border-line py-3">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="font-display text-[1.15rem]">{stop.city}</span>
                            <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-burgundy">
                              {stop.date}
                            </span>
                          </div>
                          <p className="mt-1 flex items-center gap-1.5 text-[0.72rem] text-muted">
                            <MapPin size={10} />
                            {stop.country}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <blockquote className="border-l-2 border-burgundy pl-4">
                  <p className="font-display text-[1.05rem] italic leading-relaxed text-ink-soft">
                    «{HOME_QUOTE.text}»
                  </p>
                  <footer className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted">
                    {HOME_QUOTE.author} · {HOME_QUOTE.source}
                  </footer>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Хронология"
              title="События, которые стоит удержать"
              lead="Пять опорных точек: от выхода из Москвы до возвращения и первых указов."
            />
          </Reveal>

          <div className="no-scrollbar -mx-1 mt-8 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
            {highlights.map((event, index) => (
              <Reveal
                key={event.id}
                delay={index * 0.04}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]"
              >
                <article className="flex h-full flex-col border border-line bg-paper p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl text-burgundy">{event.year}</span>
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.13em] text-muted">
                      {event.date}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.25rem] leading-[1.18]">{event.title}</h3>
                  <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted">{event.text}</p>
                  <p className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-[0.68rem] text-muted">
                    <MapPin size={10} />
                    {event.place}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6">
            <Link to="/route" className="link-arrow">
              Полная хронология посольства
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Изображения"
              title="Смотреть на эпоху"
              lead="Портреты, города, верфи и документы. Подписи и лицензии проверены."
            />
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-12">
            {GALLERY_PREVIEW.map((key, index) => {
              const galleryItem = GALLERY.find((item) => item.image === key);
              if (!galleryItem) return null;
              return (
                <Reveal
                  key={key}
                  delay={index * 0.06}
                  className={index === 0 ? 'md:col-span-6' : 'md:col-span-3'}
                >
                  <Figure
                    image={IMAGES[key]}
                    title={galleryItem.title}
                    ratio={index === 0 ? '16 / 11' : '4 / 5'}
                    sizes={index === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 100vw'}
                  />
                </Reveal>
              );
            })}
          </div>

          <div className="mt-6">
            <Link to="/gallery" className="link-arrow">
              Вся галерея · 21 изображение
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-page section-pad-sm grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-copper">
              Голос эпохи
            </p>
            <Seal className="mt-6 h-14 w-14 text-copper" />
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <blockquote>
                <p className="font-display text-[clamp(1.4rem,2.8vw,2.35rem)] italic leading-snug">
                  «{HOME_QUOTE.text}»
                </p>
                <footer className="mt-5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-paper/50">
                  {HOME_QUOTE.author} · {HOME_QUOTE.source}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Содержание"
              title="Тринадцать сюжетов архива"
              lead="Можно читать подряд, а можно выбрать один вопрос и идти от него."
            />
          </Reveal>

          <div className="mt-8 border-t border-line">
            {HOME_CHAPTERS.map((chapter, index) => (
              <Reveal key={chapter.path} delay={Math.min(index * 0.015, 0.12)}>
                <Link
                  to={chapter.path}
                  className="group grid grid-cols-[2.2rem_1fr_auto] items-center gap-3 border-b border-line py-4 transition-colors hover:bg-paper-light sm:grid-cols-[3.2rem_1fr_18rem_auto] sm:gap-5 sm:py-5"
                >
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-burgundy">
                    {chapter.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.12rem] leading-snug transition-colors group-hover:text-burgundy sm:text-[1.3rem]">
                      {chapter.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted sm:hidden">
                      {chapter.label}
                    </span>
                  </span>
                  <span className="hidden text-[0.82rem] leading-snug text-muted sm:block">
                    {chapter.description}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-burgundy"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/45">
        <div className="container-page section-pad-sm grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Проверка</p>
            <h2 className="display mt-3 text-[clamp(1.9rem,3.6vw,3rem)]">Что осталось в памяти?</h2>
            <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">
              Десять вопросов о целях, маршруте и результатах. Без штрафов за ошибки — с разбором
              каждого ответа.
            </p>
          </div>
          <div className="md:text-right">
            <Link
              to="/quiz"
              className="group inline-flex items-center gap-3 bg-burgundy px-6 py-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper transition hover:bg-burgundy-deep"
            >
              Пройти викторину
              <ArrowRight
                size={15}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
