import { activities } from '../data/portfolio.js';
import Section, { Reveal } from './ui/Section.jsx';

export default function Activities() {
  return (
    <Section id="activites" index={4} title="Activités et compétitions">
      <div className="grid gap-6">
        {activities.map((a) => (
          <Reveal as="article" key={a.role} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-display text-xl font-semibold">{a.role}</h3>
              <p className="shrink-0 text-sm font-medium text-accent">{a.period}</p>
            </div>
            <p className="mt-1 text-muted">{a.team}</p>
            <ul className="mt-5 max-w-3xl space-y-3">
              {a.points.map((pt) => (
                <li key={pt.slice(0, 24)} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
