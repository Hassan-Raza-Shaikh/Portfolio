/** A pencil going back and forth across a 50 by 50 bubble */
const SCRIBBLE =
  'M3.8 14.1L21.2 3.9L27.8 1.3L2.9 24L2.4 27.5L34.2 5.4L39.6 5.1L3.1 35.5L4 37.6L43.8 9.6L44.7 11.7L8.8 42.8L11.5 43.1L47.5 18.3L48.1 22L17.3 47.8L20.4 49.2L50.6 27.6L47.3 32.9L28.8 50.5';

/** An answer bubble that has been filled in by hand. Each turn makes it look like a different go. */
export default function Scribble({ letter, turn = 0 }: { letter: string; turn?: number }) {
  return (
    <span className="scribble" aria-hidden="true">
      {letter}
      <svg viewBox="-3 -3 56 56">
        <path d={SCRIBBLE} transform={`rotate(${turn} 25 25)`} />
      </svg>
    </span>
  );
}
