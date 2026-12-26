import type { CSSProperties } from 'react';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const COLUMN = LETTERS.split('').join('\n');

interface NameGridProps {
  name: string;
  /** Total columns on the sheet. Shorter names leave the rest blank. */
  columns?: number;
  /** Fill the bubbles in one after the other when the page loads */
  animate?: boolean;
}

/**
 * The name block of a bubble sheet: one box per letter, and under it a column of
 * A to Z with that letter filled in. Decorative, so callers give the name as text too.
 */
export default function NameGrid({ name, columns = name.length, animate = false }: NameGridProps) {
  const letters = name.toUpperCase().slice(0, columns).padEnd(columns).split('');

  return (
    <div
      className={animate ? 'name-grid is-animated' : 'name-grid'}
      style={{ '--cols': columns } as CSSProperties}
      aria-hidden="true"
    >
      {letters.map((letter, i) => {
        const row = LETTERS.indexOf(letter);
        return (
          <div className="name-col" key={i} style={{ '--i': i } as CSSProperties}>
            <span className="name-box">{letter}</span>
            <span className="name-letters">
              {COLUMN}
              {row >= 0 && <i className="name-fill" style={{ '--row': row } as CSSProperties} />}
            </span>
          </div>
        );
      })}
    </div>
  );
}
