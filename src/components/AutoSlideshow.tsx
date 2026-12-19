import { useCallback, useEffect, useRef, useState } from 'react';
import type { MediaItem } from '../data/media';
import { ChevronLeft, ChevronRight } from './Icons';
import styles from './AutoSlideshow.module.css';

interface AutoSlideshowProps {
  slides: MediaItem[];
  interval?: number;
  aspectRatio?: string;
  objectPosition?: string;
  showCounter?: boolean;
  showArrows?: boolean;
  showProgress?: boolean;
  showCaption?: boolean;
  pausedExternal?: boolean;
  initialIndex?: number;
  controlledIndex?: number;
  onIndexChange?: (index: number) => void;
  onOpenLightbox?: (slides: MediaItem[], index: number) => void;
  className?: string;
  imageClassName?: string;
  label?: string;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

const AutoSlideshow = ({
  slides,
  interval = 4600,
  aspectRatio = '4 / 3',
  objectPosition = 'center center',
  showCounter = true,
  showArrows = true,
  showProgress = true,
  showCaption = false,
  pausedExternal = false,
  initialIndex = 0,
  controlledIndex,
  onIndexChange,
  onOpenLightbox,
  className = '',
  imageClassName = '',
  label = 'Project photo slideshow',
}: AutoSlideshowProps) => {
  const [internalIndex, setInternalIndex] = useState(
    Math.min(initialIndex, Math.max(0, slides.length - 1))
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const preloadedRef = useRef<Set<string>>(new Set());

  const safeIndex =
    slides.length === 0
      ? 0
      : (controlledIndex !== undefined ? controlledIndex : internalIndex) % slides.length;

  const setIndex = useCallback(
    (next: number) => {
      if (slides.length === 0) return;
      const wrapped = ((next % slides.length) + slides.length) % slides.length;
      if (controlledIndex === undefined) {
        setInternalIndex(wrapped);
      }
      onIndexChange?.(wrapped);
    },
    [controlledIndex, onIndexChange, slides.length]
  );

  // Reset safely when slide pool changes (e.g., category filter switch)
  useEffect(() => {
    if (controlledIndex === undefined) {
      setInternalIndex(0);
    }
  }, [slides, controlledIndex]);

  // Listen to OS reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Preload next & previous images so transitions never flicker
  useEffect(() => {
    if (slides.length < 2) return;
    const nextIdx = (safeIndex + 1) % slides.length;
    const prevIdx = (safeIndex - 1 + slides.length) % slides.length;
    [slides[safeIndex], slides[nextIdx], slides[prevIdx]].forEach((item) => {
      if (!item || preloadedRef.current.has(item.src)) return;
      const img = new Image();
      img.src = item.src;
      preloadedRef.current.add(item.src);
    });
  }, [safeIndex, slides]);

  const isPaused = isHovered || isFocused || pausedExternal || reducedMotion || slides.length < 2;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setIndex(safeIndex + 1);
    }, interval);
    return () => window.clearInterval(timer);
  }, [isPaused, interval, safeIndex, setIndex]);

  if (slides.length === 0) return null;

  const currentSlide = slides[safeIndex];
  const canOpen = Boolean(onOpenLightbox);

  return (
    <div
      className={`${styles.frame} ${className}`}
      style={{ aspectRatio }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {/* Stacked opacity crossfade layer (only render current + adjacent for speed) */}
      <div
        className={`${styles.stage} ${canOpen ? styles.clickable : ''}`}
        onClick={canOpen ? () => onOpenLightbox?.(slides, safeIndex) : undefined}
        onKeyDown={
          canOpen
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenLightbox?.(slides, safeIndex);
                }
              }
            : undefined
        }
        tabIndex={canOpen ? 0 : undefined}
        role={canOpen ? 'button' : undefined}
        aria-label={
          canOpen ? `Open ${currentSlide.title} in full gallery viewer` : undefined
        }
      >
        {slides.map((slide, idx) => {
          const isCurrent = idx === safeIndex;
          const isPrev = idx === (safeIndex - 1 + slides.length) % slides.length;
          const isNext = idx === (safeIndex + 1) % slides.length;
          if (!isCurrent && !isPrev && !isNext) return null;

          return (
            <img
              key={slide.id}
              src={slide.src}
              alt={slide.title}
              loading={isCurrent ? 'eager' : 'lazy'}
              style={{ objectPosition }}
              className={`${styles.slideImg} ${isCurrent ? styles.activeImg : ''} ${imageClassName}`}
              aria-hidden={!isCurrent}
            />
          );
        })}
        {(showCaption || showCounter) && <div className={styles.scrim} aria-hidden="true" />}
      </div>

      {/* Optional minimal bottom caption */}
      {showCaption && (
        <div className={styles.caption} aria-live="polite">
          <span className={styles.captionCat}>{currentSlide.category}</span>
          <span className={styles.captionTitle}>{currentSlide.title}</span>
        </div>
      )}

      {/* Counter */}
      {showCounter && slides.length > 1 && (
        <div className={styles.counter} aria-hidden="true">
          <span>{String(safeIndex + 1).padStart(2, '0')}</span>
          <span className={styles.counterSlash}>/</span>
          <span className={styles.counterTotal}>{String(slides.length).padStart(2, '0')}</span>
        </div>
      )}

      {/* Manual Prev / Next Arrows */}
      {showArrows && slides.length > 1 && (
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={(e) => {
              e.stopPropagation();
              setIndex(safeIndex - 1);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={(e) => {
              e.stopPropagation();
              setIndex(safeIndex + 1);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Subtle Progress Hairline */}
      {showProgress && slides.length > 1 && (
        <div className={styles.progressTrack} aria-hidden="true">
          <span
            key={`${safeIndex}-${slides.length}`}
            className={`${styles.progressBar} ${isPaused ? styles.paused : ''}`}
            style={{ animationDuration: `${interval}ms` }}
          />
        </div>
      )}
    </div>
  );
};

export default AutoSlideshow;
