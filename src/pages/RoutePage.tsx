import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ROUTE_STOPS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import SmartImage from '../components/ui/SmartImage';
import RouteMap from '../components/route/RouteMap';
import Timeline from '../components/timeline/Timeline';

const chapter = chapterByPath('/route');

export default function RoutePage() {
  const [activeId, setActiveId] = useState(ROUTE_STOPS[0].id);
  const mapRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = ROUTE_STOPS.findIndex((stop) => stop.id === activeId);
  const activeStop = ROUTE_STOPS[activeIndex] ?? ROUTE_STOPS[0];

  function step(direction: number) {
    const next = (activeIndex + direction + ROUTE_STOPS.length) % ROUTE_STOPS.length;
    setActiveId(ROUTE_STOPS[next].id);
  }

  function selectAndScroll(id: string) {
    setActiveId(id);
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <PageHero
        chapter={chapter}
        image="routeMap1699"
        imageCaption="Маршруты Петра I по Европе"
        imageNote="Гравюра около 1699 года. Схема показывает не только сухопутные, но и морские участки путешествия."
      />

      <section ref={mapRef} className="section-pad scroll-mt-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Интерактивная карта"
              title="Четырнадцать остановок на пути"
              lead="Выберите точку на карте или в списке: справа появятся дата, место и событие."
            />
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-7">
            <div className="min-w-0 lg:col-span-8">
              <Reveal>
                <div className="border border-line bg-paper-light p-2.5 sm:p-3">
                  <RouteMap
                    stops={ROUTE_STOPS}
                    activeId={activeId}
                    onSelect={setActiveId}
                  />
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-1 pb-0.5 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.13em] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-[2px] w-5 bg-burgundy" /> маршрут
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full border border-burgundy bg-paper" />
                      остановка
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-burgundy" /> выбрано
                    </span>
                    <span className="ml-auto sm:hidden">Прокрутите карту</span>
                  </div>
                </div>
              </Reveal>

              <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1">
                {ROUTE_STOPS.map((stop, index) => (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveId(stop.id)}
                    className={
                      stop.id === activeId
                        ? 'shrink-0 border border-burgundy bg-burgundy px-2.5 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-paper'
                        : 'shrink-0 border border-line px-2.5 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-muted transition hover:border-line-dark hover:text-ink'
                    }
                    aria-pressed={stop.id === activeId}
                  >
                    {String(index + 1).padStart(2, '0')} {stop.city.split(' и ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <Reveal delay={0.08}>
                <div className="flex h-full flex-col border border-line bg-paper-light">
                  <div className="relative">
                    {activeStop.image ? (
                      <SmartImage
                        image={IMAGES[activeStop.image]}
                        ratio="16 / 10"
                        sizes="(min-width: 1024px) 30vw, 100vw"
                      />
                    ) : (
                      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-paper-deep">
                        <span className="chapter-mark absolute select-none text-[9rem] leading-none opacity-70">
                          {String(activeIndex + 1).padStart(2, '0')}
                        </span>
                        <MapPin size={30} className="relative text-burgundy/70" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 bg-paper/92 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-burgundy backdrop-blur">
                      Остановка {String(activeIndex + 1).padStart(2, '0')} / {ROUTE_STOPS.length}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.13em] text-burgundy">
                        {activeStop.date}
                      </span>
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">
                        {activeStop.country}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[1.9rem] leading-none">
                      {activeStop.city}
                    </h3>
                    <p className="mt-2 font-display text-[1.02rem] italic text-forest">
                      {activeStop.title}
                    </p>
                    <p className="mt-3 flex-1 text-[0.86rem] leading-relaxed text-ink-soft/90">
                      {activeStop.text}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 border-t border-line">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      className="inline-flex items-center justify-center gap-2 border-r border-line py-3 font-mono text-[0.53rem] uppercase tracking-[0.12em] text-muted transition hover:bg-paper hover:text-ink"
                    >
                      <ChevronLeft size={14} />
                      Назад
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      className="inline-flex items-center justify-center gap-2 py-3 font-mono text-[0.53rem] uppercase tracking-[0.12em] text-muted transition hover:bg-paper hover:text-ink"
                    >
                      Далее
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <p className="mt-6 max-w-3xl border-l-2 border-copper pl-4 text-[0.8rem] leading-relaxed text-muted">
            Даты приведены по старому стилю, как это принято в русской историографии. В Европе в
            это время действовал новый стиль; расхождение составляет около десяти дней.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Список остановок"
              title="Остановка за остановкой"
              lead="Краткий путеводитель по маршруту. Нажмите на карточку, чтобы вернуться к карте."
            />
          </Reveal>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
            {ROUTE_STOPS.map((stop, index) => (
              <button
                key={stop.id}
                type="button"
                onClick={() => selectAndScroll(stop.id)}
                className="group flex h-full flex-col bg-paper p-5 text-left transition-colors hover:bg-paper-light sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-burgundy">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-muted">
                    {stop.date}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.4rem] leading-tight">{stop.city}</h3>
                <p className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.13em] text-muted">
                  {stop.country}
                </p>
                <p className="mt-2.5 flex-1 text-[0.8rem] leading-relaxed text-muted">
                  {stop.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 border-t border-line pt-3 font-mono text-[0.52rem] uppercase tracking-[0.13em] text-ink-soft transition group-hover:text-burgundy">
                  Показать на карте
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </button>
            ))}
            <a
              href="#timeline"
              className="group hidden flex-col justify-between bg-paper-deep/40 p-6 transition-colors hover:bg-paper-deep/60 xl:flex"
            >
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-copper">
                1697–1698
              </span>
              <div>
                <h3 className="mt-4 font-display text-[1.4rem] leading-tight">И обратно в Москву</h3>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-muted">
                  Возвращение 25 августа 1698 года замыкает маршрут. Дальше — хронология
                  двадцати событий.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 border-t border-line pt-3 font-mono text-[0.52rem] uppercase tracking-[0.13em] text-ink-soft transition group-hover:text-burgundy">
                  Смотреть хронологию
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section id="timeline" className="section-pad scroll-mt-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Хронология"
              title="От Азова до возвращения"
              lead="Двадцать событий: подготовка, путь, переговоры, поворот к Балтике."
            />
          </Reveal>
          <div className="mt-8">
            <Timeline />
          </div>
        </div>
      </section>

      <PageNav currentPath="/route" />
    </>
  );
}
