import { portfolioData } from '@/lib/portfolioData';

export default function Work() {
  return (
    <section className="work" id="more-work">
      <h2 className="section-title">More of my work</h2>
      {portfolioData.work.map((group) => (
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
