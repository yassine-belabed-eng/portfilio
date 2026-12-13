import { about } from '../data/portfolio.js';
import Section, { Reveal } from './ui/Section.jsx';

export default function About() {
  return (
    <Section id="a-propos" index={1} title="À propos">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>

        <Reveal className="space-y-8">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Formation</h3>
            <ul className="space-y-4">
              {about.education.map((e) => (
                <li key={e.degree} className="rounded-xl border border-line bg-surface p-5">
                  <p className="font-display text-lg font-semibold leading-snug">{e.degree}</p>
                  <p className="mt-2 text-sm text-muted">{e.school}</p>
                  <p className="mt-1 text-sm font-medium tabular-nums text-fg">{e.period}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Langues</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {about.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-medium text-fg">{l.name}</span> <span className="text-muted">· {l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
