import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV, OTHER_PROJECTS, SOURCES_CHAPTER } from '../../data/content';
import { nextChapter } from '../../lib/nav';
import Seal from '../ui/Seal';

const COLUMNS = [
  { title: 'Контекст и путь', items: NAV.slice(0, 5) },
  { title: 'Дипломатия и опыт', items: NAV.slice(5, 10) },
  { title: 'Люди и проверка', items: [...NAV.slice(10), SOURCES_CHAPTER] },
];

export default function Footer() {
  const location = useLocation();
  const next = nextChapter(location.pathname);

  return (
    <footer className="bg-forest text-paper">
      <div className="border-b border-paper/15">
        <div className="container-page grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper/45">
              Следующий раздел · {next.number}
            </p>
            <Link to={next.path} className="group mt-3 inline-flex items-start gap-3 sm:gap-5">
              <span className="display max-w-[16ch] text-[clamp(2rem,4.6vw,4.2rem)] leading-[0.98] transition-colors duration-300 group-hover:text-copper">
                {next.title}
              </span>
              <ArrowUpRight
                size={26}
                className="mt-1 shrink-0 text-copper transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-xs text-sm leading-relaxed text-paper/55 lg:ml-auto lg:text-right">
              {next.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <Seal className="h-12 w-12 shrink-0 text-copper" />
            <div>
              <p className="font-display text-2xl leading-none">Великое посольство</p>
              <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-paper/45">
                Европа · 1697–1698
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/55">
            Дипломатическая миссия, которая не достигла главной цели, но стала школой для царя и
            поворотом российской политики к Балтике.
          </p>
          <p className="mt-6 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/35">
            Учебный исторический архив
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-7">
          {COLUMNS.map((column) => (
            <div key={column.title} className="min-w-0">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/35">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.items.map((chapter) => (
                  <li key={chapter.path}>
                    <Link
                      to={chapter.path}
                      className="group inline-flex items-baseline gap-2 text-[0.8rem] leading-snug text-paper/65 transition hover:text-paper"
                    >
                      <span className="font-mono text-[0.52rem] text-copper/80">{chapter.number}</span>
                      <span className="transition group-hover:translate-x-0.5">{chapter.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="container-page py-11 sm:py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-copper">
                Продолжить исследование
              </p>
              <h2 className="display mt-2 text-[clamp(1.8rem,3.4vw,2.8rem)]">
                Другие исторические исследования
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-paper/45 sm:text-right">
              Самостоятельные проекты о Петре I и Азовских походах. Другой дизайн, другие сюжеты,
              общая эпоха.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {OTHER_PROJECTS.map((project, index) => (
              <a
                key={project.href}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group border border-paper/20 p-6 transition duration-300 hover:border-copper/70 hover:bg-paper/5 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-paper/35">
                    Проект {index === 0 ? 'I' : 'II'}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-paper/45 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper"
                  />
                </div>
                <h3 className="mt-6 font-display text-[1.7rem] leading-none">{project.title}</h3>
                <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-copper">
                  {project.subtitle}
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/55">
                  {project.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-paper/70">
                  {project.label}
                  <span className="h-px w-5 bg-copper/70 transition-all duration-300 group-hover:w-8" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="container-page flex flex-col gap-2 py-5 text-[0.7rem] leading-relaxed sm:flex-row sm:items-center sm:justify-between">
          <p className="text-paper/60">
            <span className="block sm:inline">© 2026 · Великое посольство Петра I</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Учебный проект · 8В · Иван Демидов</span>
          </p>
          <p className="text-paper/35">
            Изображения: общественное достояние и Creative Commons · кредиты в разделе «Источники»
          </p>
        </div>
      </div>
    </footer>
  );
}
