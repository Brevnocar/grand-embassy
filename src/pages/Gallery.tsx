import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { chapterByPath } from '../lib/nav';
import GalleryGrid from '../components/gallery/GalleryGrid';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const chapter = chapterByPath('/gallery');

export default function Gallery() {
  return (
    <>
      <PageHero
        chapter={chapter}
        image="embassyStorck"
        imageCaption="Прибытие русского посольства в Амстердам"
        imageNote="Картина Абрахама Сторка, между 1697 и 1708 годами. Праздничная встреча на Амстеле 29 августа 1697 года."
      />

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Собрание"
              title="Двадцать одно изображение эпохи"
              lead="Портреты, города, верфи, карты и документы. Фильтруйте по теме и открывайте подписи с кредитами."
            />
          </Reveal>

          <div className="mt-8">
            <GalleryGrid />
          </div>

          <div className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <p className="max-w-3xl text-[0.8rem] leading-relaxed text-muted">
              Часть изображений создана позже событий: это картины XIX века, поздние гравюры и
              исторические карты. В подписях указано, где именно изображение является
              реконструкцией или устойчивым легендарным образом, а не документальным свидетельством.
            </p>
            <Link to="/sources" className="link-arrow">
              Кредиты и лицензии
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav currentPath="/gallery" />
    </>
  );
}
