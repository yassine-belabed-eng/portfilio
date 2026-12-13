import { useEffect, useRef } from 'react';

// Ajoute .is-visible quand l'élément entre dans l'écran (animation définie dans index.css,
// automatiquement neutralisée si l'utilisateur préfère réduire les animations).
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Conteneur standard d'une section : ancre, titre numéroté, largeur max.
export default function Section({ id, index, title, children, className = '' }) {
  const headingId = `${id}-titre`;
  return (
    <section id={id} aria-labelledby={headingId} className={`px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 id={headingId} className="mb-12 flex items-baseline gap-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            <span className="font-sans text-sm font-medium tabular-nums text-accent" aria-hidden="true">
              {String(index).padStart(2, '0')}
            </span>
            {title}
            <span className="ml-2 hidden h-px flex-1 translate-y-[-0.35em] bg-line sm:block" aria-hidden="true" />
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
