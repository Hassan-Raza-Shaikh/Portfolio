'use client';

import { usePaper } from './PaperProvider';

export default function ShowAnswers({ className }: { className?: string }) {
  const { showAll, toggleAll } = usePaper();
  return (
    <button type="button" className={className} aria-pressed={showAll} onClick={toggleAll}>
      {showAll ? 'Hide the answers' : 'Show all the answers'}
    </button>
  );
}
