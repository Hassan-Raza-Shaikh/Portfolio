import { portfolioData } from '@/lib/portfolioData';
import type { RecordRow } from '@/types/portfolio';

function Rows({ rows }: { rows: RecordRow[] }) {
  return (
    <dl className="record-rows">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Record() {
  const { record, skills } = portfolioData;
  return (
    <section className="record" id="record">
      <div>
        <h2 className="section-title">On record</h2>
        <Rows rows={record} />
      </div>
      <div>
        <h2 className="section-title">What I work with</h2>
        <Rows rows={skills} />
      </div>
    </section>
  );
}
