import Image from 'next/image';
import { portfolioData } from '@/lib/portfolioData';

export default function Work() {
  const { shots, work } = portfolioData;
  return (
    <section className="work" id="work">
      <h2 className="section-title">The rest of the work</h2>

      <ul className="shots">
        {shots.map((s) => (
          <li key={s.name}>
            <a href={s.url}>
              <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 900px) 60vw, 92vw" />
              <strong>{s.name}</strong>
            </a>
            <p>{s.caption}</p>
          </li>
        ))}
      </ul>

      {work.map((group) => (
        <div className="work-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li className="work-row" key={item.name}>
                <h4>{item.name}</h4>
                <p>{item.what}</p>
                <span className="work-when">{item.when}</span>
                <span className="work-links">
                  {item.links.length > 0
                    ? item.links.map((l) => (
                        <a key={l.url} href={l.url}>
                          {l.label}
                          <span className="sr-only"> for {item.name}</span>
                        </a>
                      ))
                    : 'Private code'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
