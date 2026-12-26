'use client';

import type { ReactNode } from 'react';
import { usePaper } from '@/components/common/PaperProvider';
import type { Question } from '@/types/portfolio';

const LETTER = ['A', 'B', 'C', 'D'];

/** A pencil going back and forth across a 50 by 50 bubble */
const SCRIBBLE =
  'M3.8 14.1L21.2 3.9L27.8 1.3L2.9 24L2.4 27.5L34.2 5.4L39.6 5.1L3.1 35.5L4 37.6L43.8 9.6L44.7 11.7L8.8 42.8L11.5 43.1L47.5 18.3L48.1 22L17.3 47.8L20.4 49.2L50.6 27.6L47.3 32.9L28.8 50.5';

interface QuestionCardProps {
  question: Question;
  number: number;
  figure: ReactNode;
}

export default function QuestionCard({ question: q, number, figure }: QuestionCardProps) {
  const { picks, showAll, pick } = usePaper();
  const picked = picks[q.id];
  const answered = picked !== undefined;
  const open = answered || showAll;
  const right = picked === q.answer;

  return (
    <article className="question" id={q.id} aria-labelledby={`${q.id}-ask`}>
      <div className="question-ask">
        <span className="question-number" aria-hidden="true">
          {number}
        </span>
        <div>
          <h2 id={`${q.id}-ask`}>
            <span className="sr-only">Question {number}. </span>
            {q.ask}
          </h2>
          {q.quote && (
            <blockquote className="question-quote">
              <p lang="ur-Latn">“{q.quote.text}”</p>
              <footer>{q.quote.gloss}</footer>
            </blockquote>
          )}
          <ul className="options" data-open={open}>
            {q.options.map((option, i) => (
              <li key={option}>
                <button
                  type="button"
                  className="option"
                  aria-pressed={picked === i}
                  aria-disabled={open}
                  data-picked={picked === i}
                  data-answer={open && i === q.answer}
                  onClick={() => !open && pick(q.id, i)}
                >
                  <span className="option-bubble" aria-hidden="true">
                    {LETTER[i]}
                    <svg viewBox="-3 -3 56 56">
                      <path d={SCRIBBLE} pathLength={1} />
                    </svg>
                  </span>
                  <span className="option-text">
                    {option}
                    {open && i === q.answer && <span className="option-note"> Answer</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="verdict" role="status">
            {answered && (right ? 'Right, 1 mark.' : `Not this time, it’s ${LETTER[q.answer]}.`)}
          </p>
        </div>
      </div>

      <div className="answer" data-open={open}>
        <div className="answer-text">
          <h3>{q.result}</h3>
          {q.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="answer-credit">
            <strong>{q.project}.</strong> {q.credit}
          </p>
          {q.links.length > 0 && (
            <ul className="links">
              {q.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url}>
                    {l.label}
                    <span className="sr-only"> for {q.project}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {figure}
      </div>
    </article>
  );
}
