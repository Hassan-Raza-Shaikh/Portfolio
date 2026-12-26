import { portfolioData } from '@/lib/portfolioData';

export default function People() {
  return (
    <section className="people" id="people">
      <h2 className="section-title">Teaching and events</h2>
      <blockquote className="people-quote">
        <p>
          From what started off as just saying that yeah I could try to do this to becoming the head for the whole
          conference, it was a phenomenal experience.
        </p>
        <footer>
          <a href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7529614947203571712">My post after ICET 2026</a>
        </footer>
      </blockquote>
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
