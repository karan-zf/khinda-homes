import { Link } from 'react-router-dom';
import { processSteps, serviceDossiers } from '../data/services';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReveal } from '../hooks/useReveal';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowRight, CheckIcon } from '../components/Icons';
import styles from './ServicesPage.module.css';

const ServicesPage = () => {
  useDocumentTitle(
    'Services — Precision Millwork, Painting & Flooring | Khinda Limited',
    'Explore Khinda Limited services across Alberta and British Columbia: precision millwork and cabinetry, professional painting, quality flooring and tiling, plus supporting renovation and exterior finishing.'
  );

  const { isOpen: lightboxOpen, openLightbox } = useLightbox();
  const listReveal = useReveal(0.05);
  const processReveal = useReveal(0.08);

  return (
    <div className={styles.page}>
      {/* Editorial Light Header */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className="eyebrow">Our Capabilities</span>
            <h1 className={styles.title}>
              Three core trades.{' '}
              <span className="serif-gold">Complete finishing.</span>
            </h1>
          </div>
          <div className={styles.introRight}>
            <p className={styles.lead}>
              Khinda Limited specializes in <strong>precision millwork</strong>,{' '}
              <strong>professional painting</strong>, and <strong>quality flooring</strong> across
              Alberta and British Columbia—supported by project planning, renovations, basement
              development, and exterior finishing.
            </p>
            <div className={styles.jumpNav} aria-label="Jump to service">
              {serviceDossiers.map((service) => (
                <a key={service.slug} href={`#${service.slug}`} className={styles.jumpPill}>
                  <span>{service.index}</span> {service.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Service Chapters with Category-Specific Auto Slideshows */}
      <section className={styles.chapters}>
        <div
          ref={listReveal.ref}
          className={`container reveal ${listReveal.visible ? 'is-visible' : ''}`}
        >
          {serviceDossiers.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.slug}
                key={service.slug}
                className={`${styles.chapter} ${reversed ? styles.chapterReversed : ''}`}
              >
                <div className={styles.chapterMedia}>
                  <AutoSlideshow
                    slides={service.slides}
                    interval={4400 + (idx % 3) * 450}
                    aspectRatio={idx === 2 ? '16 / 10' : '4 / 3'}
                    showCaption
                    pausedExternal={lightboxOpen}
                    onOpenLightbox={(slides, i) => openLightbox(slides, i)}
                    label={`${service.title} photo slideshow`}
                  />
                </div>

                <div className={styles.chapterBody}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterNum}>{service.index}</span>
                    {service.isCore && <span className={styles.coreTag}>Core Trade</span>}
                  </div>

                  <h2 className={styles.chapterTitle}>{service.title}</h2>
                  <p className={styles.chapterTagline}>{service.tagline}</p>
                  <p className={styles.chapterNarrative}>{service.narrative}</p>

                  <ul className={styles.includesList}>
                    {service.includes.map((item) => (
                      <li key={item}>
                        <CheckIcon size={13} className={styles.checkIcon} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.chapterActions}>
                    <Link to={`/services/${service.slug}`} className="btn btn--ink">
                      Open Trade Page
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.quoteOption)}`}
                      className="btn btn--outline-dark"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dark 4-Step Process Band */}
      <section className={styles.processBand}>
        <div
          ref={processReveal.ref}
          className={`container reveal ${processReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.processHeader}>
            <span className="eyebrow eyebrow--light">How We Work</span>
            <h2 className={styles.processTitle}>
              From consultation{' '}
              <span className="serif-gold-light">to final finish.</span>
            </h2>
          </div>

          <div className={styles.processGrid}>
            {processSteps.map((step) => (
              <div key={step.index} className={styles.processStep}>
                <span className={styles.stepIndex}>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className={styles.ctaBand}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <span className="eyebrow">Multi-Trade Coordination</span>
            <h2>
              Need more than one trade?{' '}
              <span className="serif-gold">Let&apos;s coordinate it cleanly.</span>
            </h2>
          </div>
          <Link to="/contact" className="btn btn--gold">
            Start a Project
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
