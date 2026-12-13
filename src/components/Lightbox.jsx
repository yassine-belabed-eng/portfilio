import { useCallback, useEffect, useRef, useState } from 'react';
import { asset } from '../utils.js';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './ui/Icons.jsx';

// Galerie plein écran. S'appuie sur <dialog> (showModal) : le focus reste
// piégé dans la fenêtre et le reste de la page devient inerte.
// Clavier : ← / → pour naviguer, Échap pour fermer. Mobile : balayage.
export default function Lightbox({ title, images, startIndex = 0, onClose }) {
  const dialogRef = useRef(null);
  const thumbsRef = useRef(null);
  const touchX = useRef(null);
  const [index, setIndex] = useState(startIndex);
  const count = images.length;

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog.showModal();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  // Précharge les images voisines pour une navigation fluide
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = asset(images[(i + count) % count].src);
    });
    thumbsRef.current
      ?.querySelector(`[data-i="${index}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index, images, count]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const current = images[index];

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Captures d'écran — ${title}`}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        // Échap
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
      className="lightbox-in m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 text-white backdrop:bg-black/60"
    >
      <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <header className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="truncate text-sm">
            <span className="font-semibold">{title}</span>
            <span className="ml-3 tabular-nums text-white/75" aria-live="polite">
              {index + 1} / {count}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la galerie (Échap)"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            autoFocus
          >
            <CloseIcon />
          </button>
        </header>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <figure className="flex h-full max-h-full flex-col items-center justify-center">
            <img
              key={current.src}
              src={asset(current.src)}
              alt={current.alt}
              className="lightbox-in max-h-[calc(100%-3rem)] max-w-full rounded-md object-contain shadow-2xl"
            />
            <figcaption className="mt-3 max-w-3xl px-2 text-center text-sm text-white/80">{current.alt}</figcaption>
          </figure>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Image précédente"
                className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/25 sm:left-5"
              >
                <ChevronLeftIcon width={24} height={24} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Image suivante"
                className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/25 sm:right-5"
              >
                <ChevronRightIcon width={24} height={24} />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <ul ref={thumbsRef} className="flex gap-2 overflow-x-auto px-4 py-3 sm:justify-center sm:px-6" aria-label="Miniatures">
            {images.map((img, i) => (
              <li key={img.src} data-i={i} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Afficher l'image ${i + 1} sur ${count}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`block h-12 w-20 overflow-hidden rounded border-2 transition-opacity ${
                    i === index ? 'border-white opacity-100' : 'border-transparent opacity-50 hover:opacity-90'
                  }`}
                >
                  <img src={asset(img.src)} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
