import { PEOPLE, type Person } from '../data/content';
import { chapterByPath } from '../lib/nav';
import { IMAGES } from '../lib/images';
import Monogram from '../components/ui/Monogram';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import SmartImage from '../components/ui/SmartImage';
import { useLightbox } from '../components/ui/Lightbox';

const chapter = chapterByPath('/people');

export default function People() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="wildianum"
        imageCaption="Пётр I в музее Якоба де Вильде"
        imageNote="Гравюра около 1698 года. Встреча царя с коллекционером и его дочерью Марией, которая запечатлела этот визит."
      />

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Галерея лиц"
              title="Люди, без которых поездка была бы невозможна"
              lead="Послы, монархи, дипломаты и волонтёры. Не для всех сохранились прижизненные портреты."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {PEOPLE.map((person, index) => (
              <PersonCard key={person.id} person={person} index={index} />
            ))}
          </div>

          <p className="mt-8 max-w-3xl border-l-2 border-copper pl-4 text-[0.8rem] leading-relaxed text-muted">
            Карточки с монограммами — не выдуманные портреты, а обозначение отсутствующего
            изображения. Для Головина, Возницына, Витсена, Вильгельма III, Августа II и Софии
            Ганноверской в проекте нет проверенного портрета с ясной лицензией, поэтому мы не
            подменяем его случайной картинкой.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/30">
        <div className="container-page section-pad-sm">
          <Reveal>
            <SectionHeading
              eyebrow="Состав"
              title="Кто ещё ехал с царём"
              lead="Посольство было городом в пути: кроме послов и волонтёров, в нём были писцы, переводчики, священники, музыканты, солдаты и слуги."
            />
          </Reveal>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              ['Дворяне', 'Официальная свита, охрана и представительские функции.'],
              ['Волонтёры', 'Молодые люди, отправленные учиться морскому и военному делу.'],
              ['Обслуживание', 'Писцы, переводчики, священники, музыканты, повара, солдаты и слуги.'],
            ].map(([title, text]) => (
              <div key={title} className="bg-paper p-5 sm:p-6">
                <p className="font-display text-xl text-burgundy">{title}</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageNav currentPath="/people" />
    </>
  );
}

function PersonCard({ person, index }: { person: Person; index: number }) {
  const { open } = useLightbox();
  const image = person.image ? IMAGES[person.image] : null;

  return (
    <Reveal delay={Math.min(index * 0.03, 0.2)}>
      <article className="hover-lift flex h-full flex-col border border-line bg-paper-light">
        {image ? (
          <button
            type="button"
            onClick={() =>
              open([
                {
                  image,
                  title: person.name,
                  meta: `${person.role}. ${person.fact}`,
                },
              ])
            }
            className="relative block w-full cursor-zoom-in overflow-hidden text-left"
            aria-label={`Открыть портрет: ${person.name}`}
          >
            <SmartImage
              image={image}
              ratio="4 / 5"
              sizes="(min-width: 1536px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
              imgClassName="transition-transform duration-[1.4s] ease-out hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />
          </button>
        ) : (
          <Monogram initials={person.initials} />
        )}

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted">
              {person.years}
            </span>
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-faint">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="mt-2 font-display text-[1.35rem] leading-tight">{person.name}</h3>
          <p className="mt-1 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.11em] text-burgundy">
            {person.role}
          </p>
          <p className="mt-3 flex-1 text-[0.8rem] leading-relaxed text-muted">{person.text}</p>
          <p className="mt-4 border-t border-line pt-3 text-[0.75rem] leading-relaxed text-ink-soft">
            <span className="font-mono text-[0.47rem] uppercase tracking-[0.12em] text-copper">
              Факт ·{' '}
            </span>
            {person.fact}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
