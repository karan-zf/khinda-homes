import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getMediaByCategory,
  mediaCategories,
  mediaLibrary,
  type MediaCategory,
} from '../data/media';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowRight, ArrowUpRight } from '../components/Icons';
import styles from './PortfolioPage.module.css';

const INITIAL_COUNT = 12;
const STEP_COUNT = 12;

function parseCategory(value: string | null): MediaCategory {
  if (!value) return 'All';
  const match = mediaCategories.find((c) => c.toLowerCase() === value.toLowerCase());
  return match ?? 'All';
}

const PortfolioPage = () => {
  useDocumentTitle(
    'Portfolio — Millwork, Painting & Flooring | Khinda Limited',
    'Browse Khinda Limited photography across precision millwork, professional painting, quality flooring, on-site craftsmanship, and supporting renovations in Alberta and British Columbia.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseCategory(searchParams.get('category'));
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [hoverPreviewId, setHoverPreviewId] = useState<string | null>(null);
  const { isOpen: lightboxOpen, openLightbox } = useLightbox();

  const items = useMemo(() => getMediaByCategory(activeCategory), [activeCategory]);
  const spotlightSlides = useMemo(() => items.slice(0, 10), [items]);
  const displayed = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
    setSpotlightIdx(0);
    setHoverPreviewId(null);
  }, [activeCategory]);

  const handleCategoryChange = (cat: MediaCategory) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const previewItem =
    items.find((i) => i.id === hoverPreviewId) ?? items[0] ?? mediaLibrary[0];

  return (
    <div className={styles.page}>
      {/* Editorial Intro + Category-Specific Auto Spotlight */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroLeft}>
            <span className="eyebrow">Portfolio · {mediaLibrary.length} Curated Photographs</span>
            <h1 className={styles.title}>
              Selected <span className="serif-gold">work &amp; detail.</span>
            </h1>
            <p className={styles.lead}>
              Authentic photography from Khinda Limited projects in precision millwork,
              professional painting, and quality flooring—serving clients across Alberta and
              British Columbia, alongside supporting renovations and on-site craftsmanship.
              Filter by trade, watch the spotlight rotate automatically, or click any image to
              inspect full-screen.
            </p>
            <div className={styles.countMeta}>
              <strong>{items.length}</strong> photographs in{' '}
              <span>{activeCategory === 'All' ? 'Full Archive' : activeCategory}</span>
            </div>
          </div>

          <div className={styles.heroRight}>
            <AutoSlideshow
              slides={spotlightSlides}
              interval={4400}
              aspectRatio="4 / 3"
              showCaption
              pausedExternal={lightboxOpen}
              controlledIndex={spotlightIdx}
              onIndexChange={setSpotlightIdx}
              onOpenLightbox={(slides, i) => openLightbox(slides, i, setSpotlightIdx)}
              label={`${activeCategory} featured slideshow`}
            />
          </div>
        </div>
      </section>

      {/* Filter Bar + Dual View Toggle (Gallery / Index) */}
      <section className={styles.archive}>
        <div className="container">
          <div className={styles.toolbar}>
            <div className={styles.tabs} role="tablist" aria-label="Filter portfolio by category">
              {mediaCategories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.tab} ${active ? styles.tabActive : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className={styles.viewToggle} role="group" aria-label="Portfolio view mode">
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'gallery' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('gallery')}
              >
                Gallery
              </button>
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'index' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('index')}
              >
                Index
              </button>
            </div>
          </div>

          {viewMode === 'gallery' ? (
            <>
              <div className={styles.grid}>
                {displayed.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.card}
                    onClick={() => openLightbox(items, idx)}
                  >
                    <div className={styles.thumbWrap}>
                      <img src={item.src} alt={item.title} loading="lazy" />
                      <span className={styles.badge}>{item.category}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <span className={styles.cardIdx}>
                        {String(idx + 1).padStart(2, '0')} · {item.tags.join(' / ')}
                      </span>
                      <h2 className={styles.cardTitle}>{item.title}</h2>
                    </div>
                  </button>
                ))}
              </div>

              {hasMore && (
                <div className={styles.loadMore}>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setVisibleCount((prev) => prev + STEP_COUNT)}
                  >
                    Load More ({items.length - visibleCount} remaining)
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Award-winning Architecture Studio Text Index View */
            <div className={styles.indexLayout}>
              <div className={styles.indexList}>
                <div className={styles.indexHead}>
                  <span>No.</span>
                  <span>Work Description</span>
                  <span>Category</span>
                  <span aria-hidden="true" />
                </div>
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.indexRow} ${previewItem?.id === item.id ? styles.indexRowActive : ''}`}
                    onMouseEnter={() => setHoverPreviewId(item.id)}
                    onFocus={() => setHoverPreviewId(item.id)}
                    onClick={() => openLightbox(items, idx)}
                  >
                    <span className={styles.rowNum}>{String(idx + 1).padStart(2, '0')}</span>
                    <span className={styles.rowTitle}>{item.title}</span>
                    <span className={styles.rowCat}>{item.category}</span>
                    <ArrowUpRight size={14} className={styles.rowArrow} />
                  </button>
                ))}
              </div>

              <div className={styles.indexPreview}>
                <button
                  type="button"
                  className={styles.previewBox}
                  onClick={() => {
                    const idx = items.findIndex((i) => i.id === previewItem.id);
                    openLightbox(items, idx >= 0 ? idx : 0);
                  }}
                >
                  <img src={previewItem.src} alt={previewItem.title} />
                  <div className={styles.previewCaption}>
                    <span>{previewItem.tags.join(' · ')}</span>
                    <strong>{previewItem.title}</strong>
                    <p>{previewItem.description}</p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
