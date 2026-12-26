import { portfolioData } from '@/lib/portfolioData';

export default function Teaching() {
  return (
    <section className="teaching" id="teaching">
      <h2 className="section-title">Teaching and events</h2>
      <ul className="roles">
        {portfolioData.roles.map((r) => (
          <li key={r.title + r.where}>
            <h3>{r.title}</h3>
            <p className="role-where">
              {r.where}, {r.when}
            </p>
            <p>{r.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
