import { links } from '../data/portfolio.js';
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './ui/Icons.jsx';
import Section, { Reveal } from './ui/Section.jsx';

const channels = [
  { label: 'E-mail', value: links.email, href: `mailto:${links.email}`, Icon: MailIcon, external: false },
  { label: 'WhatsApp', value: links.whatsapp, href: links.whatsappUrl, Icon: WhatsAppIcon, external: true },
  { label: 'LinkedIn', value: 'yassine-belabed-6353b3364', href: links.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', value: 'yassine-belabed-eng', href: links.github, Icon: GitHubIcon, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" index={7} title="Contact">
      <Reveal className="max-w-2xl">
        <p className="text-lg leading-relaxed text-muted">
          À la recherche d'un stage PFE en développement logiciel. Pour échanger, écrivez-moi par e-mail, sur WhatsApp ou sur LinkedIn.
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {channels.map(({ label, value, href, Icon, external }) => (
          <Reveal as="li" key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">
                  {label}
                  {external && <span className="sr-only"> (nouvel onglet)</span>}
                </span>
                <span className="block truncate font-medium text-fg group-hover:text-accent">{value}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
