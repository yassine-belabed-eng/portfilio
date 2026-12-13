import { links, profile } from '../data/portfolio.js';
import { asset } from '../utils.js';
import { ArrowDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from './ui/Icons.jsx';
import { Reveal } from './ui/Section.jsx';

const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200';

export default function Hero() {
  return (
    <section id="accueil" aria-label="Présentation" className="relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 md:pt-40 md:pb-28">
      {/* Grille décorative discrète */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
        <Reveal className="order-2 md:order-1">
          <p className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPinIcon width={16} height={16} />
            {profile.location}
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-4 text-lg font-medium text-accent sm:text-xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#projets" className={`${btn} bg-accent text-on-accent hover:bg-accent-strong`}>
              Voir mes projets
              <ArrowDownIcon width={18} height={18} />
            </a>
            <a
              href={asset(profile.cv)}
              download="CV_Yassine_Belabed.pdf"
              className={`${btn} border border-line bg-surface text-fg hover:border-accent hover:text-accent`}
            >
              <DownloadIcon width={18} height={18} />
              Télécharger mon CV
            </a>
            <a href="#contact" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>
              <MailIcon width={18} height={18} />
              Me contacter
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Réseaux">
            <li>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Yassine Belabed (nouvel onglet)"
                className="grid h-11 w-11 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Yassine Belabed (nouvel onglet)"
                className="grid h-11 w-11 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal className="order-1 justify-self-center md:order-2">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 rounded-full border border-dashed border-accent/40" />
            {/* Photo du hero : chargée en priorité (pas de lazy-loading) */}
            <img
              src={asset(profile.photo)}
              alt={profile.photoAlt}
              width="318"
              height="318"
              fetchPriority="high"
              className="relative h-44 w-44 rounded-full object-cover ring-4 ring-surface sm:h-56 sm:w-56 lg:h-72 lg:w-72"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
