import { ArrowUpRight } from 'lucide-react';
import { SOURCE_GROUPS } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGE_LIST } from '../lib/images';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import SmartImage from '../components/ui/SmartImage';

const chapter = chapterByPath('/sources');

const METHOD = [
  {
    title: 'Даты',
    text: 'Основные даты даны по старому стилю, как принято в русской историографии. Расхождение с новым стилем — около десяти дней; в тексте это оговорено.',
  },
  {
    title: 'Цитаты',
    text: 'Прямые цитаты приведены по публикациям документов и писем. Там, где источник не даёт точной формулировки, используется пересказ, а не выдуманная речь.',
  },
  {
    title: 'Изображения',
    text: 'Каждое изображение имеет подпись, автора, дату и лицензию. Поздние картины и гравюры отмечены как реконструкции или легендарные образы.',
  },
];

const LICENSE_NOTES = [
  { code: 'Public domain', text: 'Произведения, срок охраны которых истёк. Можно использовать свободно; музейные кредиты сохранены в подписях.' },
  { code: 'CC0', text: 'Отказ от прав в максимально возможном объёме. Атрибуция не обязательна, но мы указываем автора и источник.' },
  { code: 'CC BY-SA 4.0', text: 'Требует указания автора и распространения производных работ на тех же условиях.' },
  { code: 'CC BY-SA 3.0', text: 'Требует указания автора и сохранения лицензии для производных материалов.' },
];

export default function Sources() {
  const licenseCounts = IMAGE_LIST.reduce<Record<string, number>>((accumulator, image) => {
    accumulator[image.license] = (accumulator[image.license] ?? 0) + 1;
    return accumulator;
  }, {});

  return (
    <>
      <PageHero
        chapter={chapter}
        lead="Библиография, музеи и цифровые коллекции, на которые опирается проект. Здесь же — полные кредиты всех изображений."
      />

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Метод"
              title="Как мы работаем с источниками"
              lead="Проект образовательный, но это не значит, что можно пренебрегать проверкой."
            />
          </Reveal>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {METHOD.map((item) => (
              <div key={item.title} className="bg-paper p-5 sm:p-6">
                <p className="font-display text-xl text-burgundy">{item.title}</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-10">
            {SOURCE_GROUPS.map((group, groupIndex) => (
              <Reveal key={group.title}>
                <section className="border-t border-line pt-7">
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-4">
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-burgundy">
                        {String(groupIndex + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-2 max-w-xs font-display text-[1.55rem] leading-tight">
                        {group.title}
                      </h3>
                      <p className="mt-2 max-w-sm text-[0.82rem] leading-relaxed text-muted">
                        {group.description}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <ul>
                        {group.entries.map((entry) => (
                          <li key={entry.title} className="border-b border-line py-4 first:pt-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <p className="font-display text-[1.08rem] leading-snug">
                                  {entry.title}
                                </p>
                                <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted">
                                  {[entry.author, entry.year].filter(Boolean).join(' · ')}
                                </p>
                                {entry.note ? (
                                  <p className="mt-1.5 max-w-2xl text-[0.8rem] leading-relaxed text-muted">
                                    {entry.note}
                                  </p>
                                ) : null}
                              </div>
                              {entry.url ? (
                                <a
                                  href={entry.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line text-muted transition hover:border-ink hover:text-burgundy"
                                  aria-label={`Открыть источник: ${entry.title}`}
                                >
                                  <ArrowUpRight size={14} />
                                </a>
                              ) : null}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad">
          <Reveal>
            <SectionHeading
              eyebrow="Лицензии"
              title="Кредиты изображений"
              lead="Все файлы хранятся локально в WebP. Ниже — исходные произведения, авторы, даты и лицензии."
            />
          </Reveal>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {LICENSE_NOTES.map((license) => (
              <div key={license.code} className="bg-paper p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-burgundy">
                    {license.code}
                  </p>
                  <span className="font-display text-xl text-muted">
                    {licenseCounts[license.code] ?? 0}
                  </span>
                </div>
                <p className="mt-2 text-[0.74rem] leading-relaxed text-muted">{license.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3 sm:hidden">
            {IMAGE_LIST.map((image) => (
              <div key={image.id} className="border border-line bg-paper-light p-4">
                <div className="flex gap-3">
                  <div className="w-20 shrink-0">
                    <SmartImage image={image} ratio="4 / 3" sizes="80px" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[0.95rem] leading-snug">{image.title}</p>
                    <p className="mt-1 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                      {image.author} · {image.date}
                    </p>
                    <span className="mt-1.5 inline-flex border border-line px-1.5 py-0.5 font-mono text-[0.46rem] uppercase tracking-[0.1em] text-muted">
                      {image.license}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">{image.note}</p>
                <a
                  href={image.page}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-burgundy transition hover:text-burgundy-deep"
                >
                  Wikimedia Commons
                  <ArrowUpRight size={11} />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 hidden overflow-x-auto border border-line bg-paper-light sm:block">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line font-mono text-[0.5rem] uppercase tracking-[0.13em] text-muted">
                  <th className="px-4 py-3 font-medium">Изображение</th>
                  <th className="px-4 py-3 font-medium">Произведение</th>
                  <th className="px-4 py-3 font-medium">Автор</th>
                  <th className="px-4 py-3 font-medium">Дата</th>
                  <th className="px-4 py-3 font-medium">Лицензия</th>
                  <th className="px-4 py-3 font-medium">Источник</th>
                </tr>
              </thead>
              <tbody>
                {IMAGE_LIST.map((image) => (
                  <tr key={image.id} className="border-b border-line align-top last:border-b-0">
                    <td className="px-4 py-3">
                      <div className="w-20">
                        <SmartImage image={image} ratio="4 / 3" sizes="80px" />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-display text-[0.92rem] leading-snug">{image.title}</p>
                      <p className="mt-1 max-w-sm text-[0.68rem] leading-relaxed text-muted">
                        {image.note}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-[0.72rem] leading-snug text-muted">
                      {image.author}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[0.72rem] text-muted">
                      {image.date}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex border border-line px-1.5 py-0.5 font-mono text-[0.46rem] uppercase tracking-[0.1em] text-muted">
                        {image.license}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={image.page}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-burgundy transition hover:text-burgundy-deep"
                      >
                        Commons
                        <ArrowUpRight size={11} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 max-w-3xl text-[0.78rem] leading-relaxed text-muted">
            Проект не претендует на права музеев на цифровые воспроизведения. Ссылки ведут на
            страницы Wikimedia Commons, где указаны исходные собрания и условия использования.
            Изображения обработаны для веба (кадрирование, WebP), исходные файлы не
            распространяются.
          </p>
        </div>
      </section>

      <PageNav currentPath="/sources" />
    </>
  );
}
