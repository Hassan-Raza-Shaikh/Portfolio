'use client';

import { useState } from 'react';
import NameGrid from '@/components/common/NameGrid';
import { usePaper } from '@/components/common/PaperProvider';
import { portfolioData } from '@/lib/portfolioData';

const COLUMNS = 12;
const REMARKS = [
  'That’s alright, nobody’s checking.',
  'One is better than none.',
  'Not bad for a test you didn’t study for.',
  'More than half, so that’s a pass.',
  'So close.',
  'Full marks. Are you sure you didn’t look?',
];

export default function Score() {
  const { picks, reset } = usePaper();
  const [name, setName] = useState('');
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const { questions, siteUrl } = portfolioData;
  const done = questions.filter((q) => q.id in picks).length;
  const marks = questions.filter((q) => picks[q.id] === q.answer).length;
  const finished = done === questions.length;

  const copy = async () => {
    const text = `I got ${marks} out of ${questions.length} on Hassan Raza Shaikh’s test: ${siteUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
  };

  const retake = () => {
    reset();
    setName('');
    setCopied('idle');
    document.getElementById('q1')?.scrollIntoView();
  };

  if (!finished) {
    return (
      <div className="score score-waiting" id="score">
        <p>
          {done === 0
            ? 'Fill in all five and your marks show up here.'
            : `${done} of ${questions.length} done. Your marks show up here once you finish.`}
        </p>
      </div>
    );
  }

  return (
    <div className="score" id="score">
      <div className="score-text">
        <h2>
          You got {marks} out of {questions.length}.
        </h2>
        <p>{REMARKS[marks]}</p>
        <label htmlFor="score-name">Put your name on the sheet</label>
        <input
          id="score-name"
          value={name}
          maxLength={COLUMNS}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z ]/g, ''))}
        />
        <div className="actions">
          <button type="button" className="btn btn-solid" onClick={copy}>
            {copied === 'done' ? 'Copied' : 'Copy my marks'}
          </button>
          <button type="button" className="btn" onClick={retake}>
            Start again
          </button>
        </div>
        <p className="score-note" role="status">
          {copied === 'failed' && 'Your browser blocked copying. A screenshot of the sheet works too.'}
        </p>
      </div>
      <div className="score-sheet">
        <NameGrid name={name} columns={COLUMNS} />
      </div>
    </div>
  );
}
