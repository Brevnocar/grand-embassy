import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { QUIZ } from '../../data/content';
import { cn } from '../../lib/utils';
import Seal from '../ui/Seal';

type Phase = 'intro' | 'question' | 'result';

const LETTERS = ['А', 'Б', 'В', 'Г'];

function emptyAnswers(): Array<number | null> {
  return QUIZ.map(() => null);
}

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Array<number | null>>(emptyAnswers);

  const question = QUIZ[current];
  const answered = selected !== null;
  const isCorrect = selected === question.correct;

  const score = useMemo(
    () =>
      answers.reduce<number>(
        (total, answer, index) => (answer === QUIZ[index].correct ? total + 1 : total),
        0,
      ),
    [answers],
  );

  function start() {
    setAnswers(emptyAnswers());
    setCurrent(0);
    setSelected(null);
    setPhase('question');
  }

  function choose(option: number) {
    if (answered) return;
    setSelected(option);
    setAnswers((previous) => previous.map((value, index) => (index === current ? option : value)));
  }

  function next() {
    if (!answered) return;
    if (current === QUIZ.length - 1) {
      setPhase('result');
      return;
    }
    const nextIndex = current + 1;
    setCurrent(nextIndex);
    setSelected(answers[nextIndex] ?? null);
  }

  function restart() {
    setAnswers(emptyAnswers());
    setCurrent(0);
    setSelected(null);
    setPhase('intro');
  }

  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid overflow-hidden border border-line bg-paper-light lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="eyebrow">Проверка знаний</p>
                <h2 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)]">
                  Десять вопросов о посольстве
                </h2>
                <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                  Даты, имена, маршрут и — главное — разница между замыслом и результатом. Викторина
                  не требует знания мелочей: она проверяет, как вы поняли логику событий.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['10', 'вопросов'],
                  ['4', 'варианта'],
                  ['∞', 'попыток'],
                ].map(([value, label]) => (
                  <div key={label} className="border-t border-line pt-3">
                    <p className="font-display text-2xl text-burgundy">{value}</p>
                    <p className="font-mono text-[0.53rem] uppercase tracking-[0.14em] text-muted">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={start}
                className="inline-flex w-full items-center justify-center gap-3 bg-burgundy px-6 py-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper transition hover:bg-burgundy-deep sm:w-auto"
              >
                Начать викторину
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="relative hidden flex-col items-center justify-center overflow-hidden border-l border-line bg-paper-deep p-10 lg:col-span-5 lg:flex">
              <span
                aria-hidden="true"
                className="chapter-mark absolute select-none text-[16rem] leading-none opacity-70"
              >
                10
              </span>
              <div className="relative text-center">
                <Seal className="mx-auto h-16 w-16 text-burgundy" />
                <p className="mt-6 font-display text-2xl leading-tight">
                  От Азова
                  <br />
                  до Балтики
                </p>
                <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">
                  1697–1698
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}

        {phase === 'question' ? (
          <motion.div
            key={`question-${current}`}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.3 }}
            className="border border-line bg-paper-light"
          >
            <div className="border-b border-line px-5 py-4 sm:px-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-burgundy">
                  Вопрос {String(current + 1).padStart(2, '0')} / {QUIZ.length}
                </p>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                  {answered ? 'Ответ принят' : 'Выберите вариант'}
                </p>
              </div>
              <div className="mt-3 h-[3px] bg-paper-deep">
                <motion.div
                  className="h-full bg-burgundy"
                  initial={false}
                  animate={{ width: `${((current + (answered ? 1 : 0)) / QUIZ.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <h2 className="max-w-3xl font-display text-[clamp(1.45rem,3vw,2.25rem)] leading-[1.15]">
                {question.question}
              </h2>

              <div className="mt-6 grid gap-2.5">
                {question.options.map((option, index) => {
                  let state: 'idle' | 'correct' | 'wrong' = 'idle';
                  if (answered) {
                    if (index === question.correct) state = 'correct';
                    else if (index === selected) state = 'wrong';
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(index)}
                      disabled={answered}
                      data-state={state}
                      className={cn(
                        'quiz-option group flex w-full items-start gap-4 border border-line bg-paper px-4 py-3.5 text-left transition',
                        answered ? 'cursor-default' : 'cursor-pointer',
                        state === 'idle' && !answered && 'hover:border-line-dark',
                      )}
                      aria-pressed={selected === index}
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[0.58rem]',
                          state === 'correct' && 'border-forest bg-forest text-paper',
                          state === 'wrong' && 'border-burgundy bg-burgundy text-paper',
                          state === 'idle' && 'border-line-dark text-muted',
                        )}
                      >
                        {state === 'correct' ? (
                          <Check size={13} />
                        ) : state === 'wrong' ? (
                          <X size={13} />
                        ) : (
                          LETTERS[index]
                        )}
                      </span>
                      <span className="text-[0.92rem] leading-relaxed text-ink-soft">{option}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {answered ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={cn(
                        'mt-5 border-l-2 px-4 py-3',
                        isCorrect ? 'border-forest bg-forest/5' : 'border-burgundy bg-burgundy/5',
                      )}
                    >
                      <p
                        className={cn(
                          'font-mono text-[0.55rem] uppercase tracking-[0.15em]',
                          isCorrect ? 'text-forest' : 'text-burgundy',
                        )}
                      >
                        {isCorrect ? 'Верно' : 'Неверно'}
                      </p>
                      <p className="mt-1.5 max-w-3xl text-[0.87rem] leading-relaxed text-ink-soft">
                        {question.explanation}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                        Правильный ответ: {question.options[question.correct]}
                      </p>
                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-paper transition hover:bg-burgundy"
                      >
                        {current === QUIZ.length - 1 ? 'Показать результат' : 'Следующий вопрос'}
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}

        {phase === 'result' ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid gap-6 lg:grid-cols-12"
          >
            <div className="border border-line bg-paper-light p-6 text-center sm:p-8 lg:col-span-5">
              <p className="archive-label">Результат</p>
              <p className="display mt-4 text-[5rem] leading-none text-burgundy">
                {score}
                <span className="text-[2rem] text-muted"> / {QUIZ.length}</span>
              </p>
              <div className="mt-5 h-2 bg-paper-deep">
                <motion.div
                  className="h-full bg-forest"
                  initial={{ width: 0 }}
                  animate={{ width: `${(score / QUIZ.length) * 100}%` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="mt-5 font-display text-2xl">{verdict(score).title}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {verdict(score).text}
              </p>

              <div className="mt-7 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex items-center justify-center gap-2 bg-burgundy px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-paper transition hover:bg-burgundy-deep"
                >
                  <RotateCcw size={14} />
                  Пройти заново
                </button>
                <Link
                  to="/route"
                  className="inline-flex items-center justify-center gap-2 border border-line px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-ink-soft transition hover:border-ink hover:bg-paper"
                >
                  Вернуться к маршруту
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="border border-line bg-paper-light p-5 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                <p className="archive-label">Разбор ответов</p>
                <p className="font-mono text-[0.53rem] uppercase tracking-[0.14em] text-muted">
                  {score} из {QUIZ.length}
                </p>
              </div>
              <ol>
                {QUIZ.map((item, index) => {
                  const answer = answers[index];
                  const correct = answer === item.correct;
                  return (
                    <li key={item.id} className="border-b border-line py-3.5 last:border-b-0">
                      <div className="flex gap-3">
                        <span
                          className={cn(
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border',
                            correct
                              ? 'border-forest bg-forest text-paper'
                              : 'border-burgundy bg-burgundy text-paper',
                          )}
                        >
                          {correct ? <Check size={11} /> : <X size={11} />}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[0.83rem] font-medium leading-snug text-ink">
                            {index + 1}. {item.question}
                          </p>
                          <p className="mt-1 text-[0.75rem] leading-snug text-muted">
                            Ваш ответ:{' '}
                            <span className={correct ? 'text-forest' : 'text-burgundy'}>
                              {answer === null ? 'нет ответа' : item.options[answer]}
                            </span>
                          </p>
                          {!correct ? (
                            <p className="mt-0.5 text-[0.75rem] leading-snug text-forest">
                              Правильно: {item.options[item.correct]}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function verdict(score: number): { title: string; text: string } {
  if (score === QUIZ.length) {
    return {
      title: 'Безупречно',
      text: 'Вы различаете замысел, ход событий и результат — именно этого требует история посольства.',
    };
  }
  if (score >= 7) {
    return {
      title: 'Уверенный результат',
      text: 'Главное вы усвоили. Осталось уточнить детали маршрута и дипломатических итогов.',
    };
  }
  if (score >= 4) {
    return {
      title: 'Основа есть',
      text: 'Стоит вернуться к разделам о целях, переговорах и возвращении — и попробовать снова.',
    };
  }
  return {
    title: 'Начало положено',
    text: 'Посольство легко свести к легенде о царе-плотнике. Пройдите маршрут ещё раз — и результат изменится.',
  };
}
