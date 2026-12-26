import Image from 'next/image';
import Figure from '@/components/figures';
import { portfolioData } from '@/lib/portfolioData';

export default function Cases() {
  return (
    <section className="cases" id="work" aria-label="Selected work">
      {portfolioData.cases.map((c) => (
        <article className="case" id={c.id} key={c.id} aria-labelledby={`${c.id}-title`}>
          <div className="case-text">
            <p className="case-name">{c.name}</p>
            <h2 id={`${c.id}-title`}>{c.headline}</h2>
            {c.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="case-credit">{c.credit}</p>
            {c.links.length > 0 && (
              <p className="links">
                {c.links.map((l) => (
                  <a key={l.url} href={l.url}>
                    {l.label}
                    <span className="sr-only"> for {c.name}</span>
                  </a>
                ))}
              </p>
            )}
          </div>
          <div className="case-proof">
            {c.shot && (
              <Image src={c.shot.src} alt={c.shot.alt} width={1440} height={900} sizes="(min-width: 860px) 50vw, 92vw" />
            )}
            {c.figure && <Figure id={c.figure} />}
          </div>
        </article>
      ))}
    </section>
  );
}
