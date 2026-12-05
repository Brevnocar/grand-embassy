import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { chapterByPath } from '../lib/nav';
import PageHero from '../components/ui/PageHero';
import PageNav from '../components/ui/PageNav';
import Quiz from '../components/quiz/Quiz';

const chapter = chapterByPath('/quiz');

export default function QuizPage() {
  return (
    <>
      <PageHero
        chapter={chapter}
        lead="Десять вопросов без подвохов: проверьте, различаете ли вы первоначальные цели, реальные результаты и личный опыт царя."
      />

      <section className="section-pad">
        <div className="container-page">
          <div className="mx-auto max-w-5xl">
            <Quiz />

            <div className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {[
                { to: '/diplomacy', title: 'Переговоры', text: 'Почему союз не сложился.' },
                { to: '/route', title: 'Маршрут', text: 'Города, даты и остановки.' },
                { to: '/legacy', title: 'Итоги', text: 'Что действительно изменилось.' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-start justify-between gap-3 border border-line p-4 transition hover:border-line-dark hover:bg-paper-light"
                >
                  <span>
                    <span className="block font-display text-lg transition group-hover:text-burgundy">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[0.75rem] leading-snug text-muted">
                      {item.text}
                    </span>
                  </span>
                  <ArrowRight
                    size={14}
                    className="mt-1 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-burgundy"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageNav currentPath="/quiz" />
    </>
  );
}
