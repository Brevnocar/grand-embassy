import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { chapterByPath, isKnownPath } from '../../lib/nav';
import { LightboxProvider } from '../ui/Lightbox';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const chapter = chapterByPath(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const baseTitle = 'Великое посольство Петра I · 1697–1698';
    const known = isKnownPath(location.pathname);
    const title = !known
      ? 'Страница не найдена · Великое посольство'
      : location.pathname === '/'
        ? baseTitle
        : `${chapter.title} · Великое посольство`;
    document.title = title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        known
          ? chapter.description
          : 'Страница не найдена. Вернитесь к содержанию цифрового архива о Великом посольстве Петра I.',
      );
    }
  }, [location.pathname, chapter]);

  return (
    <LightboxProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          К содержанию
        </a>
        <span className="grain" aria-hidden="true" />
        <Header />

        <main id="main" className="min-h-[60vh] flex-1 pt-16 lg:pt-[4.5rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense
                fallback={
                  <div className="container-page section-pad">
                    <p className="archive-label">Загрузка раздела…</p>
                  </div>
                }
              >
                <Outlet />
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </LightboxProvider>
  );
}
