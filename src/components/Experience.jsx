import { experiences } from '../data/portfolio.js';
import Section, { Reveal } from './ui/Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" index={2} title="Expérience">
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
        {experiences.map((x) => (
          <Reveal as="li" key={x.role + x.company} className="relative">
            <span aria-hidden="true" className="absolute top-2 -left-[31px] h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-display text-xl font-semibold">{x.role}</h3>
              <p className="shrink-0 text-sm font-medium tabular-nums text-accent">{x.period}</p>
            </div>
            <p className="mt-1 text-muted">
              <span className="font-medium text-fg">{x.company}</span> · {x.location}
            </p>
            <ul className="mt-4 max-w-3xl space-y-3">
              {x.points.map((pt) => (
                <li key={pt.slice(0, 24)} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
