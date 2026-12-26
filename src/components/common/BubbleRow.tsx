import type { CSSProperties } from 'react';

interface BubbleRowProps {
  /** How many bubbles to draw */
  total: number;
  /** How many are filled, left to right. Fractions part-fill the last one. */
  filled: number;
  perRow: number;
  size?: number;
  gap?: number;
  /** Bubbles after the filled ones that get a light tint instead of an empty ring */
  tinted?: number;
  label: string;
}

/** Counts drawn as bubble-sheet bubbles, used by every figure on the page. */
export default function BubbleRow({
  total,
  filled,
  perRow,
  size = 16,
  gap = 5,
  tinted = 0,
  label,
}: BubbleRowProps) {
  const step = size + gap;
  const rows = Math.ceil(total / perRow);
  const width = perRow * step - gap + 2;
  const height = rows * step - gap + 2;
  const whole = Math.floor(filled);
  const part = filled - whole;

  const circle = (i: number, r: number) => {
    const cx = (i % perRow) * step + size / 2 + 1;
    const cy = Math.floor(i / perRow) * step + size / 2 + 1;
    return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
  };
  const range = (from: number, to: number, r: number) =>
    Array.from({ length: Math.max(0, to - from) }, (_, k) => circle(from + k, r)).join('');

  const r = size / 2;
  return (
    <svg
      className="bubbles"
      viewBox={`0 0 ${width} ${height}`}
      style={{ '--w': `${width}px` } as CSSProperties}
      role="img"
      aria-label={label}
    >
      <path className="b-empty" d={range(whole, total, r - 0.5)} />
      {tinted > 0 && <path className="b-tint" d={range(whole, whole + tinted, r - 0.5)} />}
      {part > 0 && (
        <svg
          x={(whole % perRow) * step + 1}
          y={Math.floor(whole / perRow) * step + 1}
          width={size * part}
          height={size}
          viewBox={`0 0 ${size * part} ${size}`}
        >
          <circle className="b-fill" cx={r} cy={r} r={r} />
        </svg>
      )}
      <path className="b-fill" d={range(0, whole, r)} />
    </svg>
  );
}
