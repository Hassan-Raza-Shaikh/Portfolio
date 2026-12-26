import Image from 'next/image';
import Figure from '@/components/figures';
import { portfolioData } from '@/lib/portfolioData';

export default function Cases() {
  return (
    <section className="cases" id="work" aria-label="What I built for them">
      {portfolioData.cases.map((c) => (
        <article className="case" id={c.id} key={c.id} aria-labelledby={`${c.id}-title`}>
          <div className="case-text">
            <p className="case-name">{c.name}</p>
            <h2 id={`${c.id}-title`}>{c.headline}</h2>
            <h3>Who was stuck</h3>
            <p>{c.stuck}</p>
            <h3>What we did</h3>
            <p>{c.did}</p>
            <h3>What went wrong</h3>
            <p>{c.wrong}</p>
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
              <figure className="figure">
                <Image
                  src={c.shot.src}
                  alt={c.shot.alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 860px) 50vw, 92vw"
                />
                {c.shot.caption && <figcaption>{c.shot.caption}</figcaption>}
              </figure>
            )}
            {c.figure && <Figure id={c.figure} />}
          </div>
        </article>
      ))}
      <p className="more-work">
        I’ve made plenty of other things too, from a scam-call listener to a RISC-V processor.{' '}
        <a href={portfolioData.github}>They’re all on my GitHub</a>.
      </p>
    </section>
  );
}
