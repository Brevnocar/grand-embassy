import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seal from '../components/ui/Seal';

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-page flex min-h-[55vh] flex-col items-center justify-center text-center">
        <Seal className="h-16 w-16 text-burgundy" />
        <p className="chapter-mark mt-6 text-[clamp(6rem,18vw,13rem)] leading-none">404</p>
        <h1 className="display mt-2 text-[clamp(1.8rem,4vw,3rem)]">Страница не найдена</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Возможно, ссылка устарела или в адресе ошибка. Вернитесь к содержанию архива — там
          тринадцать разделов и приложение с источниками.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 bg-burgundy px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-paper transition hover:bg-burgundy-deep"
        >
          <ArrowLeft size={14} />
          На главную
        </Link>
      </div>
    </section>
  );
}
