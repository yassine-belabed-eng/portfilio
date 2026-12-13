import { skills } from '../data/portfolio.js';
import Badge from './ui/Badge.jsx';
import Section, { Reveal } from './ui/Section.jsx';

export default function Skills() {
  return (
    <Section id="competences" index={5} title="Compétences techniques">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <Reveal key={group.category} className="rounded-xl border border-line bg-surface p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((s) => (
                <li key={s}>
                  <Badge>{s}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
