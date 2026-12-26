import { portfolioData } from '@/lib/portfolioData';

export default function Posts() {
  return (
    <section className="posts" id="posts">
      <h2>How my LinkedIn posts start</h2>
      <ul>
        {portfolioData.posts.map((p) => (
          <li key={p.url}>
            <a href={p.url}>{p.hook}</a>
            <p>{p.about}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
