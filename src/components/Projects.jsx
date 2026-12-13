import { useState } from 'react';
import { projects } from '../data/portfolio.js';
import { asset } from '../utils.js';
import Lightbox from './Lightbox.jsx';
import Badge from './ui/Badge.jsx';
import { GitHubIcon, ImagesIcon } from './ui/Icons.jsx';
import Section, { Reveal } from './ui/Section.jsx';

function ProjectCard({ project, onOpen }) {
  const cover = project.images[project.cover ?? 0];
  const count = project.images.length;

  // Un clic n'importe où sur la carte ouvre la galerie, sauf sur un lien ou un bouton.
  const onCardClick = (e) => {
    if (e.target.closest('a, button')) return;
    onOpen();
  };

  return (
    <Reveal
      as="article"
      onClick={onCardClick}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/60"
      aria-labelledby={`projet-${project.slug}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Voir les ${count} captures d'écran de ${project.title}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-surface-2"
      >
        <img
          src={asset(cover.src)}
          alt={cover.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
          <ImagesIcon width={14} height={14} />
          {count} captures
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id={`projet-${project.slug}`} className="font-display text-2xl font-semibold">
            {project.title}
          </h3>
          {project.badge && <Badge variant="accent">{project.badge}</Badge>}
        </div>
        <p className="mt-1 font-medium text-accent">{project.subtitle}</p>

        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
          {project.points.map((pt) => (
            <li key={pt.slice(0, 24)} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
              {pt}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Code source de ${project.title} sur GitHub (nouvel onglet)`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
          >
            <GitHubIcon width={18} height={18} />
            Code source
          </a>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <ImagesIcon width={18} height={18} />
            Voir les captures
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState(null);
  const openProject = projects.find((p) => p.slug === openSlug);

  return (
    <Section id="projets" index={3} title="Projets">
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((p, i) => (
          <div key={p.slug} className={projects.length % 2 === 1 && i === projects.length - 1 ? 'lg:col-span-2 lg:mx-auto lg:w-[calc(50%-1rem)]' : ''}>
            <ProjectCard project={p} onOpen={() => setOpenSlug(p.slug)} />
          </div>
        ))}
      </div>

      {openProject && (
        <Lightbox
          title={openProject.title}
          images={openProject.images}
          startIndex={0}
          onClose={() => setOpenSlug(null)}
        />
      )}
    </Section>
  );
}
