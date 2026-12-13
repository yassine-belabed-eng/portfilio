import { certifications } from '../data/portfolio.js';
import { CertificateIcon, ExternalIcon } from './ui/Icons.jsx';
import Section, { Reveal } from './ui/Section.jsx';

export default function Certifications() {
  return (
    <Section id="certifications" index={6} title="Certifications et formations">
      <ul className="grid gap-5 md:grid-cols-3">
        {certifications.map((c) => (
          <Reveal as="li" key={c.name} className="flex flex-col rounded-xl border border-line bg-surface p-6">
            <CertificateIcon className="text-accent" width={26} height={26} />
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{c.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {c.issuer} · <span className="tabular-nums">{c.year}</span>
            </p>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Vérifier la certification ${c.name} (nouvel onglet)`}
              className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4"
            >
              Vérifier la certification
              <ExternalIcon width={16} height={16} />
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
