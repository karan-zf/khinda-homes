import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getMediaByIds,
  heroVerticalSlides,
  verticalShowcasePools,
  type MediaItem,
} from '../data/media';
import { testimonials } from '../data/testimonials';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReveal } from '../hooks/useReveal';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from '../components/Icons';
import styles from './HomePage.module.css';

const HERO_INTERVAL = 5600;

const featuredPlateLeft = getMediaByIds(['img-3955', 'work-04', 'img-5080', 'img-3958']);
const featuredPlateTop = getMediaByIds(['img-5755', 'img-5751', 'img-5665', 'img-5795']);
const featuredPlateBottom = getMediaByIds(['img-5668', 'img-5635', 'work-27', 'img-4846']);

const HomePage = () => {
  useDocumentTitle(
    'Khinda Limited | Precision Millwork, Painting & Flooring',
    'Khinda Limited delivers precision millwork, professional painting, and quality flooring across Alberta and British Columbia, supported by renovations and exterior finishing.'
  );

  const { isOpen: lightboxOpen, openLightbox } = useLightbox();
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  // Synchronized slide indexes for the Three Worlds showcases
  const [millIdx, setMillIdx] = useState(0);
  const [paintIdx, setPaintIdx] = useState(0);
  const [floorIdx, setFloorIdx] = useState(0);
  const [crewIdx, setCrewIdx] = useState(0);

  const manifestoReveal = useReveal(0.08);
  const tradesReveal = useReveal(0.06);
  const galleryReveal = useReveal(0.06);
  const voicesReveal = useReveal(0.06);

  // Preload all hero slides
  useEffect(() => {
    heroVerticalSlides.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  useEffect(() => {
    if (heroPaused || lightboxOpen) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroVerticalSlides.length);
    }, HERO_INTERVAL);
    return () => window.clearInterval(timer);
  }, [heroPaused, lightboxOpen]);

  const activeHero = heroVerticalSlides[heroIdx];

  const handleOpenSynced = (
    slides: MediaItem[],
    index: number,
    syncFn: (next: number) => void
  ) => {
    openLightbox(slides, index, syncFn);
  };

  return (
    <div className={styles.page}>
      {/* ==================== ACT 1: FULL-BLEED EDITORIAL HERO ==================== */}
      <section
        className={styles.hero}
        aria-label="Khinda Limited core verticals"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className={styles.heroMedia}>
          {heroVerticalSlides.map((slide, i) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              className={`${styles.heroImg} ${i === heroIdx ? styles.heroImgActive : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <div className={styles.heroScrim} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <div className={`eyebrow eyebrow--light ${styles.heroEyebrow}`} key={`e-${activeHero.id}`}>
              {activeHero.eyebrow}
            </div>

            <h1 className={styles.heroTitle} key={`t-${activeHero.id}`}>
              <span>{activeHero.headline}</span>
              <span className={`serif-gold-light ${styles.heroItalic}`}>
                {activeHero.headlineItalic}
              </span>
            </h1>

            <p className={styles.heroDesc} key={`d-${activeHero.id}`}>
              {activeHero.description}
            </p>

            <div className={styles.heroActions}>
              <Link to={activeHero.link} className="btn btn--gold">
                {activeHero.ctaLabel}
                <ArrowRight size={14} />
              </Link>
              <Link to="/portfolio" className="btn btn--outline-light">
                View Our Work
              </Link>
            </div>
          </div>

          {/* Right Vertical Monograph Controls */}
          <div className={styles.heroRail}>
            <div className={styles.heroArrows}>
              <button
                type="button"
                className={styles.heroArrowBtn}
                onClick={() =>
                  setHeroIdx((prev) => (prev - 1 + heroVerticalSlides.length) % heroVerticalSlides.length)
                }
                aria-label="Previous highlight"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={styles.heroArrowBtn}
                onClick={() => setHeroIdx((prev) => (prev + 1) % heroVerticalSlides.length)}
                aria-label="Next highlight"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className={styles.heroIndex}>
              <span>{activeHero.index}</span>
              <span className={styles.heroRule} />
              <span className={styles.heroTotal}>03</span>
            </div>
          </div>
        </div>

        {/* Bottom Vertical Selector */}
        <div className={styles.heroBottom}>
          <div className={`container ${styles.heroBottomInner}`}>
            <div className={styles.verticalTabs} role="tablist" aria-label="Featured verticals">
              {heroVerticalSlides.map((slide, i) => {
                const active = i === heroIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.vTab} ${active ? styles.vTabActive : ''}`}
                    onClick={() => setHeroIdx(i)}
                  >
                    <span className={styles.vTabTop}>
                      <span className={styles.vTabNum}>{slide.index}</span>
                      <span className={styles.vTabLabel}>{slide.vertical}</span>
                    </span>
                    <span className={styles.vTabTrack}>
                      {active && (
                        <span
                          key={heroIdx}
                          className={`${styles.vTabBar} ${heroPaused || lightboxOpen ? styles.paused : ''}`}
                          style={{ animationDuration: `${HERO_INTERVAL}ms` }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <a href="#manifesto" className={styles.scrollCue}>
              <span>Scroll</span>
              <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== ACT 2: EDITORIAL MANIFESTO ==================== */}
      <section id="manifesto" className={styles.manifesto}>
        <div
          ref={manifestoReveal.ref}
          className={`container ${styles.manifestoGrid} reveal ${manifestoReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.manifestoText}>
            <span className="eyebrow">Khinda Limited · Alberta &amp; British Columbia</span>
            <h2 className={styles.manifestoHeading}>
              Precision millwork, painting &amp; flooring{' '}
              <span className="serif-gold">that never disappoint.</span>
            </h2>
            <p className={styles.manifestoBody}>
              Khinda Limited is a licensed, insured, and WCB-covered family-owned company
              specializing in <strong>precision millwork</strong>,{' '}
              <strong>professional painting</strong>, and <strong>quality flooring</strong> across
              Alberta and British Columbia.
            </p>
            <p className={styles.manifestoBody}>
              From our Fort McMurray office, we support residential and interior projects with
              coordinated renovations, basement development, and exterior finishing wherever our
              clients build.
            </p>
            <div className={styles.manifestoLinks}>
              <Link to="/about" className="text-link">
                Read Our Story <ArrowRight size={13} />
              </Link>
              <Link to="/services" className="text-link">
                All Capabilities <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className={styles.manifestoPlate}>
            <img
              src="/assets/company-opt/IMG_5340.jpg"
              alt="Full-height custom white oak built-in cabinetry wall and recessed niche"
              loading="lazy"
            />
            <div className={styles.plateNote}>
              <span>Millwork &amp; Built-In Joinery</span>
              <span>White Oak Cabinetry Wall</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ACT 3: THREE WORLDS (DISTINCT LAYOUTS + AUTO SLIDESHOWS) ==================== */}
      <section className={styles.threeWorlds}>
        <div className="container">
          <div className={styles.worldsHeader}>
            <span className="eyebrow">Three Core Verticals</span>
            <h2 className={styles.worldsTitle}>
              Distinct trades, <span className="serif-gold">unified standard.</span>
            </h2>
          </div>

          <div
            ref={tradesReveal.ref}
            className={`reveal ${tradesReveal.visible ? 'is-visible' : ''}`}
          >
            {/* 01 — MILLWORK: Wide Left Slideshow / Editorial Right */}
            <article className={`${styles.worldSpread} ${styles.spreadMillwork}`}>
              <div className={styles.spreadMedia}>
                <AutoSlideshow
                  slides={verticalShowcasePools.millwork}
                  interval={4500}
                  aspectRatio="4 / 3"
                  showCaption
                  pausedExternal={lightboxOpen}
                  controlledIndex={millIdx}
                  onIndexChange={setMillIdx}
                  onOpenLightbox={(slides, i) => handleOpenSynced(slides, i, setMillIdx)}
                  label="Millwork project slideshow"
                />
              </div>
              <div className={styles.spreadCopy}>
                <span className={styles.spreadNum}>01 — Architectural Woodwork</span>
                <h3 className={styles.spreadHeading}>Millwork</h3>
                <p className={styles.spreadDesc}>
                  Custom kitchens, wet bars, slatted acoustic ceilings, curved stair paneling,
                  locker banks, built-ins, floating shelving, doors, and precision trim work.
                </p>
                <div className={styles.spreadFooter}>
                  <Link to="/services/millwork" className="text-link">
                    Explore Millwork <ArrowRight size={13} />
                  </Link>
                  <Link to="/portfolio?category=Millwork" className={styles.subtleLink}>
                    See Millwork Photos
                  </Link>
                </div>
              </div>
            </article>

            {/* 02 — PAINTING: Editorial Left / Wide Right Slideshow */}
            <article className={`${styles.worldSpread} ${styles.spreadPainting}`}>
              <div className={styles.spreadCopy}>
                <span className={styles.spreadNum}>02 — Surfaces &amp; Coatings</span>
                <h3 className={styles.spreadHeading}>Painting</h3>
                <p className={styles.spreadDesc}>
                  Deep matte architectural feature walls, bright full-home interiors, wainscoting,
                  doors, baseboards, and trim finished with crisp lines and clean prep.
                </p>
                <div className={styles.spreadFooter}>
                  <Link to="/services/painting" className="text-link">
                    Explore Painting <ArrowRight size={13} />
                  </Link>
                  <Link to="/portfolio?category=Painting" className={styles.subtleLink}>
                    See Painting Photos
                  </Link>
                </div>
              </div>
              <div className={styles.spreadMedia}>
                <AutoSlideshow
                  slides={verticalShowcasePools.painting}
                  interval={5200}
                  aspectRatio="4 / 3"
                  showCaption
                  pausedExternal={lightboxOpen}
                  controlledIndex={paintIdx}
                  onIndexChange={setPaintIdx}
                  onOpenLightbox={(slides, i) => handleOpenSynced(slides, i, setPaintIdx)}
                  label="Painting project slideshow"
                />
              </div>
            </article>

            {/* 03 — FLOORING: Panoramic Plate Over Asymmetric Split Copy */}
            <article className={styles.spreadFlooring}>
              <div className={styles.flooringMedia}>
                <AutoSlideshow
                  slides={verticalShowcasePools.flooring}
                  interval={4900}
                  aspectRatio="16 / 9"
                  showCaption
                  pausedExternal={lightboxOpen}
                  controlledIndex={floorIdx}
                  onIndexChange={setFloorIdx}
                  onOpenLightbox={(slides, i) => handleOpenSynced(slides, i, setFloorIdx)}
                  label="Flooring project slideshow"
                />
              </div>
              <div className={styles.flooringCopyRow}>
                <div>
                  <span className={styles.spreadNum}>03 — Hardwood, Tile &amp; Epoxy</span>
                  <h3 className={styles.spreadHeading}>Flooring</h3>
                </div>
                <div className={styles.flooringCopyRight}>
                  <p className={styles.spreadDesc}>
                    Herringbone oak planks, wide-plank hardwood, mitered hearth borders, geometric
                    wood-and-stone inlays, terrazzo-look corridor tile, and commercial epoxy
                    coatings.
                  </p>
                  <div className={styles.spreadFooter}>
                    <Link to="/services/flooring" className="text-link">
                      Explore Flooring <ArrowRight size={13} />
                    </Link>
                    <Link to="/portfolio?category=Flooring" className={styles.subtleLink}>
                      See Flooring Photos
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==================== ACT 4: SELECTED WORK PREVIEW ==================== */}
      <section className={styles.selectedWork}>
        <div
          ref={galleryReveal.ref}
          className={`container reveal ${galleryReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.workHeader}>
            <div>
              <span className="eyebrow">Selected Monograph</span>
              <h2 className={styles.workTitle}>
                Recent finishes &amp; <span className="serif-gold">spatial work.</span>
              </h2>
            </div>
            <Link to="/portfolio" className="btn btn--outline-dark">
              Open Full Portfolio
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className={styles.workGrid}>
            <div className={styles.workPrimary}>
              <AutoSlideshow
                slides={featuredPlateLeft}
                interval={5400}
                aspectRatio="4 / 5"
                showCaption
                pausedExternal={lightboxOpen}
                onOpenLightbox={(slides, i) => openLightbox(slides, i)}
                label="Featured cabinetry showcase"
              />
            </div>
            <div className={styles.workStack}>
              <AutoSlideshow
                slides={featuredPlateTop}
                interval={4700}
                aspectRatio="16 / 10"
                showCaption
                pausedExternal={lightboxOpen}
                onOpenLightbox={(slides, i) => openLightbox(slides, i)}
                label="Architectural woodwork showcase"
              />
              <AutoSlideshow
                slides={featuredPlateBottom}
                interval={5800}
                aspectRatio="16 / 10"
                showCaption
                pausedExternal={lightboxOpen}
                onOpenLightbox={(slides, i) => openLightbox(slides, i)}
                label="Flooring and tile detail showcase"
              />
            </div>
          </div>

          <div className={styles.workSubRow}>
            <p>
              Also offering <strong>Project Planning</strong>,{' '}
              <strong>Residential Renovations &amp; Basement Development</strong>, and{' '}
              <strong>Decks, Fencing, Siding &amp; Exterior Finishing</strong>.
            </p>
            <Link to="/products" className="text-link">
              Explore Materials &amp; Finishes <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== ACT 5: ON SITE & CLIENT VOICES ==================== */}
      <section className={styles.voicesSection}>
        <div
          ref={voicesReveal.ref}
          className={`container reveal ${voicesReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.voicesGrid}>
            <div className={styles.crewColumn}>
              <span className="eyebrow eyebrow--light">On Site · Hands-On</span>
              <h2 className={styles.voicesTitle}>
                Real crews. <span className="serif-gold-light">Measured work.</span>
              </h2>
              <p className={styles.voicesDesc}>
                From laser-aligned casings and level-checked cabinetry to clean finishing walkthroughs,
                every detail is executed directly by people who stand behind their work.
              </p>
              <div className={styles.crewFrame}>
                <AutoSlideshow
                  slides={verticalShowcasePools.craftsmanship}
                  interval={4600}
                  aspectRatio="4 / 3"
                  objectPosition="center 25%"
                  showCaption
                  pausedExternal={lightboxOpen}
                  controlledIndex={crewIdx}
                  onIndexChange={setCrewIdx}
                  onOpenLightbox={(slides, i) => handleOpenSynced(slides, i, setCrewIdx)}
                  label="Khinda Limited craftsmanship on site"
                />
              </div>
            </div>

            <div className={styles.quotesColumn}>
              <div className={styles.quotesEyebrow}>Client Feedback</div>
              {testimonials.map((t) => (
                <figure key={t.id} className={styles.quoteItem}>
                  <blockquote>“{t.text}”</blockquote>
                  <figcaption>
                    <span className={styles.quoteRule} />
                    {t.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ACT 6: FINAL INVITATION ==================== */}
      <section className={styles.ctaBand}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <span className="eyebrow">Start a Project</span>
            <h2 className={styles.ctaHeading}>
              Have a space in mind?{' '}
              <span className="serif-gold">Let&apos;s plan the finish.</span>
            </h2>
          </div>
          <div className={styles.ctaButtons}>
            <Link to="/contact" className="btn btn--ink">
              Request a Quote
              <ArrowRight size={14} />
            </Link>
            <Link to="/portfolio" className="btn btn--outline-dark">
              Browse Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
