import type { ReactNode } from 'react';
import BubbleRow from '@/components/common/BubbleRow';
import type { FigureId } from '@/types/portfolio';

function Scheduler() {
  const loads = [
    { name: 'Busy', ours: 95 },
    { name: 'Busier', ours: 80 },
    { name: 'Busiest', ours: 64 },
  ];
  return (
    <>
      <div className="fig-rows">
        <div className="fig-row">
          <span className="fig-label">The paper’s rule</span>
          <BubbleRow total={20} filled={20} perRow={20} label="Paper's rule: 100%, 20 of 20 bubbles" />
          <span className="fig-value">100%</span>
        </div>
        {loads.map((l) => (
          <div className="fig-row" key={l.name}>
            <span className="fig-label">Short jobs first, {l.name.toLowerCase()}</span>
            <BubbleRow total={20} filled={l.ours / 5} perRow={20} label={`${l.name} cluster: ${l.ours}%`} />
            <span className="fig-value">{l.ours}%</span>
          </div>
        ))}
      </div>
      <figcaption>
        Average time to finish a job at three loads where the GPUs can’t keep up. One bubble is 5%, and fewer is
        better.
      </figcaption>
    </>
  );
}

function Radar() {
  return (
    <>
      <BubbleRow
        total={1104}
        filled={26}
        tinted={522}
        perRow={48}
        size={9}
        gap={3}
        label="1,104 bubbles, one per model: 26 filled, 522 tinted, 556 empty"
      />
      <ul className="fig-key">
        <li className="k-fill">26 past the line</li>
        <li className="k-tint">522 below it</li>
        <li className="k-empty">556 don’t say</li>
      </ul>
      <figcaption>One bubble per model. The line is 10²⁵ operations of training compute.</figcaption>
    </>
  );
}

function ExtraData() {
  const runs = [
    { name: 'Maths model, real problems only', n: 49 },
    { name: 'Maths model, plus 5,624 extra', n: 34 },
    { name: 'General model, real problems only', n: 23 },
    { name: 'General model, plus 5,624 extra', n: 12 },
  ];
  return (
    <>
      <div className="fig-grid">
        {runs.map((r) => (
          <div key={r.name}>
            <p className="fig-count">
              {r.n} <span>of 126</span>
            </p>
            <BubbleRow total={126} filled={r.n} perRow={21} size={10} gap={3} label={`${r.name}: ${r.n} of 126 right`} />
            <p className="fig-label">{r.name}</p>
          </div>
        ))}
      </div>
      <figcaption>Test solutions with the right final answer, after the same amount of training.</figcaption>
    </>
  );
}

function SecondOpinion() {
  return (
    <>
      <BubbleRow total={33} filled={20} perRow={11} size={34} gap={10} label="33 wrong marks, 20 of them flagged" />
      <figcaption>Every bubble is a mark the AI got wrong. The filled ones were flagged for a person to check.</figcaption>
    </>
  );
}

function Ledger() {
  return (
    <>
      <blockquote className="ledger-said">
        <p lang="ur-Latn">“Ali ne 500 diye aur Ahmed ne 1200, nahi 1500 ka saman udhaar liya.”</p>
        <footer>Ali paid 500, and Ahmed took goods worth 1200, no, 1500, on credit.</footer>
      </blockquote>
      <table className="ledger">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">What happened</th>
            <th scope="col">Rs</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ali</td>
            <td>Paid back</td>
            <td>500</td>
          </tr>
          <tr>
            <td>Ahmed</td>
            <td>Took goods on credit</td>
            <td>
              <del>1,200</del> 1,500
            </td>
          </tr>
        </tbody>
      </table>
      <figcaption>One sentence, two entries, and the correction is caught.</figcaption>
    </>
  );
}

const FIGURES: Record<FigureId, () => ReactNode> = {
  scheduler: Scheduler,
  radar: Radar,
  'extra-data': ExtraData,
  'second-opinion': SecondOpinion,
  ledger: Ledger,
};

export default function Figure({ id }: { id: FigureId }) {
  const Chart = FIGURES[id];
  return (
    <figure className={`figure figure-${id}`}>
      <Chart />
    </figure>
  );
}
