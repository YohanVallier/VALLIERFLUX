import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CaseStudyScreenshot } from '../../content/case-studies';
import { uiCopy } from '../../content/ui';
import { useLocale } from '../../i18n/locale';
import styles from './CaseStudyGallery.module.css';

export interface CaseStudyGalleryProps {
  screenshots: CaseStudyScreenshot[];
}

export function CaseStudyGallery({ screenshots }: CaseStudyGalleryProps) {
  const locale = useLocale();
  const ui = uiCopy[locale].gallery;
  const headingId = useId();
  const captionId = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpen = useRef(false);

  const base = import.meta.env.BASE_URL;
  const imageAt = (shot: CaseStudyScreenshot) => `${base}${shot.src.replace(/^\/+/, '')}`;
  const active = activeIndex === null ? null : (screenshots[activeIndex] ?? null);

  function openAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
  }

  function close() {
    setActiveIndex(null);
  }

  function move(delta: number) {
    setActiveIndex((current) => {
      if (current === null || screenshots.length === 0) return current;
      return (current + delta + screenshots.length) % screenshots.length;
    });
  }

  useEffect(() => {
    if (activeIndex === null) {
      if (wasOpen.current) triggerRef.current?.focus();
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  function focusables(): HTMLElement[] {
    const dialog = overlayRef.current;
    if (!dialog) return [];
    return [dialog, ...dialog.querySelectorAll<HTMLElement>('button:not(:disabled)')];
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(screenshots.length - 1);
      return;
    }
    if (event.key !== 'Tab') return;

    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleBackdropMouseDown(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) close();
  }

  return (
    <section className={styles.gallery} aria-labelledby={headingId} data-gallery>
      <h2 id={headingId} className={styles.heading}>
        {ui.title}
      </h2>
      <ul className={styles.grid}>
        {screenshots.map((shot, index) => (
          <li key={shot.src}>
            <button
              type="button"
              className={styles.thumbnail}
              aria-label={ui.open(shot.caption)}
              onClick={(event) => openAt(index, event.currentTarget)}
            >
              <img src={imageAt(shot)} alt="" loading="lazy" decoding="async" />
              <span className={styles.thumbnailCaption}>{shot.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {active && activeIndex !== null ? (
        <div className={styles.overlay} role="presentation" onMouseDown={handleBackdropMouseDown}>
          <div
            ref={overlayRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={captionId}
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className={styles.header}>
              <p className={styles.counter} aria-live="polite">
                {ui.counter(activeIndex + 1, screenshots.length)}
              </p>
              <button
                ref={closeRef}
                type="button"
                className={styles.iconButton}
                aria-label={ui.close}
                title={ui.close}
                onClick={close}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <figure className={styles.figure}>
              <img className={styles.image} src={imageAt(active)} alt={active.alt} />
              <figcaption id={captionId} className={styles.caption}>
                {active.caption}
              </figcaption>
            </figure>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={ui.previous}
                title={ui.previous}
                onClick={() => move(-1)}
                disabled={screenshots.length < 2}
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={ui.next}
                title={ui.next}
                onClick={() => move(1)}
                disabled={screenshots.length < 2}
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>

            <p className={styles.hint}>{ui.hint}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
