import Scribble from '@/components/common/Scribble';
import { portfolioData } from '@/lib/portfolioData';

const TURNS = [0, 172, 8, 186, -9, 164];

export default function Reasons() {
  return (
    <section className="reasons" id="why">
      <h2 className="section-title">Why should you notice me?</h2>
      <p className="reasons-hint">Fill in all that apply. I went ahead and did it for you.</p>
      <ul>
        {portfolioData.reasons.map((r, i) => (
          <li key={r.claim}>
            <Scribble letter={String.fromCharCode(65 + i)} turn={TURNS[i % TURNS.length]} />
            <div>
              <h3>{r.claim}</h3>
              <p>{r.proof}</p>
              {r.links.length > 0 && (
                <p className="links">
                  {r.links.map((l) => (
                    <a key={l.url} href={l.url}>
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
