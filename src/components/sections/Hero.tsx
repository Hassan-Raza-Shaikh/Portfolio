import NameGrid from '@/components/common/NameGrid';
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
          I build AI products, then try to prove them wrong.
        </h1>
        <p>
          I’m Hassan, a third-year AI student at GIK Institute in Pakistan. I train models, build products people can
          open and use, and check if the results hold up. I also teach AI to beginners and help run student tech events.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">
            See my work
          </a>
          <a className="btn" href={portfolioData.cv}>
            Download my CV
          </a>
        </div>
      </div>
    </section>
  );
}
