import Scribble from '@/components/common/Scribble';
import { portfolioData } from '@/lib/portfolioData';

const TURNS = [0, 172, 8, 186, -9];

/** The whole idea of the page as one filled-in question, linking down to each project */
export default function BuiltFor() {
  return (
    <section className="built-for" id="who">
      <h2 className="section-title">Who was stuck?</h2>
      <p className="built-for-hint">Fill in all that apply.</p>
      <ul>
        {portfolioData.people.map((p, i) => (
          <li key={p.href}>
            <a href={p.href}>
              <Scribble letter={String.fromCharCode(65 + i)} turn={TURNS[i % TURNS.length]} />
              <span className="built-for-who">{p.who}</span>
              <span className="built-for-project">{p.project}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
