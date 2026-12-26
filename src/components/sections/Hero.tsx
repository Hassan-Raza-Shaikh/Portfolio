import NameGrid from '@/components/common/NameGrid';
import ShowAnswers from '@/components/common/ShowAnswers';
import { portfolioData } from '@/lib/portfolioData';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-sheet">
        <NameGrid name={portfolioData.name} animate />
      </div>
      <div className="hero-text">
        <h1>
          <span className="sr-only">{portfolioData.name}. </span>
          I go looking for problems.
        </h1>
        <p>
          I’m Hassan, a third-year AI student at GIK Institute in Pakistan. I train models, build products around
          them, and then check if the results hold up. A few times they didn’t, and those turned out to be the
          interesting ones.
        </p>
        <p>So here’s a test on my work. Five questions, one mark each, and you don’t need to study for it.</p>
        <div className="actions">
          <a className="btn btn-solid" href="#q1">
            Start question 1
          </a>
          <ShowAnswers className="btn" />
        </div>
      </div>
    </section>
  );
}
