import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { serviceDossiers } from '../data/services';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowRight, CheckIcon, ChevronLeft } from '../components/Icons';
import styles from './ServiceDetailPage.module.css';

const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const serviceIndex = serviceDossiers.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? serviceDossiers[serviceIndex] : null;
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const { isOpen: lightboxOpen, openLightbox } = useLightbox();

  useDocumentTitle(
    service
      ? `${service.title} | Khinda Limited`
      : 'Services | Khinda Limited',
    service?.summary
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const prevService =
    serviceDossiers[(serviceIndex - 1 + serviceDossiers.length) % serviceDossiers.length];
  const nextService = serviceDossiers[(serviceIndex + 1) % serviceDossiers.length];

  return (
    <div className={styles.page}>
      {/* Full-Bleed Trade Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img
            src={service.slides[0]?.src}
            alt={service.title}
            className={styles.heroBgImg}
          />
          <div className={styles.heroScrim} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <Link to="/services" className={styles.backLink}>
            <ChevronLeft size={16} />
            All Services
          </Link>

          <div className={styles.heroCopy}>
            <span className="eyebrow eyebrow--light">
              Service {service.index} {service.isCore ? '· Core Trade' : ''}
            </span>
            <h1 className={styles.title}>{service.title}</h1>
            <p className={styles.tagline}>{service.tagline}</p>
            <div className={styles.heroActions}>
              <Link
                to={`/contact?service=${encodeURIComponent(service.quoteOption)}`}
                className="btn btn--gold"
              >
                Request Quote for {service.shortTitle}
                <ArrowRight size={13} />
              </Link>
              <Link
                to={`/portfolio?category=${encodeURIComponent(service.portfolioCategory)}`}
                className="btn btn--outline-light"
              >
                Filter Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trade Narrative + Synced Feature Slideshow */}
      <section className={styles.overview}>
        <div className={`container ${styles.overviewGrid}`}>
          <div className={styles.copyCol}>
            <span className="eyebrow">Scope &amp; Craftsmanship</span>
            <h2 className={styles.sectionTitle}>What we deliver</h2>
            <p className={styles.narrative}>{service.narrative}</p>

            <div className={styles.scopeBox}>
              <div className={styles.scopeLabel}>Included Capabilities</div>
              <ul>
                {service.includes.map((item) => (
                  <li key={item}>
                    <CheckIcon size={14} className={styles.check} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.slideshowCol}>
            <AutoSlideshow
              slides={service.slides}
              interval={4600}
              aspectRatio="4 / 3"
              showCaption
              pausedExternal={lightboxOpen}
              controlledIndex={heroSlideIdx}
              onIndexChange={setHeroSlideIdx}
              onOpenLightbox={(slides, i) => openLightbox(slides, i, setHeroSlideIdx)}
              label={`${service.title} showcase slideshow`}
            />
          </div>
        </div>
      </section>

      {/* Complete Photo Plate Grid for This Trade */}
      <section className={styles.platesSection}>
        <div className="container">
          <div className={styles.platesHeader}>
            <div>
              <span className="eyebrow">{service.shortTitle} Photography</span>
              <h2 className={styles.platesTitle}>
                {service.slides.length} selected <span className="serif-gold">plates.</span>
              </h2>
            </div>
            <Link
              to={`/portfolio?category=${encodeURIComponent(service.portfolioCategory)}`}
              className="text-link"
            >
              Open in Portfolio <ArrowRight size={13} />
            </Link>
          </div>

          <div className={styles.platesGrid}>
            {service.slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={styles.plateCard}
                onClick={() => openLightbox(service.slides, idx, setHeroSlideIdx)}
              >
                <div className={styles.plateImgWrap}>
                  <img src={item.src} alt={item.title} loading="lazy" />
                </div>
                <div className={styles.plateMeta}>
                  <span className={styles.plateIdx}>{String(idx + 1).padStart(2, '0')}</span>
                  <span className={styles.plateTitle}>{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Trade Navigation */}
      <nav className={styles.tradePager} aria-label="Adjacent services">
        <div className={`container ${styles.pagerInner}`}>
          <Link to={`/services/${prevService.slug}`} className={styles.pagerLink}>
            <span className={styles.pagerLabel}>← Previous Trade</span>
            <span className={styles.pagerTitle}>{prevService.title}</span>
          </Link>
          <Link to={`/services/${nextService.slug}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
            <span className={styles.pagerLabel}>Next Trade →</span>
            <span className={styles.pagerTitle}>{nextService.title}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default ServiceDetailPage;
