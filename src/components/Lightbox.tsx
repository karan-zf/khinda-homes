import { useEffect } from 'react';
import type { MediaItem } from '../data/media';
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons';
import styles from './Lightbox.module.css';

interface LightboxProps {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

const Lightbox = ({ items, index, onClose, onChangeIndex }: LightboxProps) => {
  const safeIndex = items.length > 0 ? ((index % items.length) + items.length) % items.length : 0;
  const item = items[safeIndex];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((safeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((safeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [safeIndex, items.length, onClose, onChangeIndex]);

  if (!item) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.counter}>
          {String(safeIndex + 1).padStart(2, '0')} <span>/</span>{' '}
          {String(items.length).padStart(2, '0')}
        </div>
        <div className={styles.topTag}>{item.category}</div>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close gallery viewer"
        >
          <CloseIcon size={20} />
        </button>
      </div>

      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        {items.length > 1 && (
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => onChangeIndex((safeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        <div className={styles.imageBox}>
          <img src={item.src} alt={item.title} />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => onChangeIndex((safeIndex + 1) % items.length)}
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      <div className={styles.footer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.tags}>{item.tags.join(' · ')}</div>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.desc}>{item.description}</p>
      </div>
    </div>
  );
};

export default Lightbox;
