import { Link } from 'react-router-dom';
import { materialProcess, materialSpreads } from '../data/products';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReveal } from '../hooks/useReveal';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowRight } from '../components/Icons';
import styles from './ProductsPage.module.css';

const ProductsPage = () => {
  useDocumentTitle(
    'Products, Materials & Finishes | Khinda Limited',
    'Precision millwork cabinetry and veneers, professional interior paints, quality hardwood, herringbone flooring, tile, epoxy coatings, and exterior finishes across Alberta and British Columbia.'
  );

  const { isOpen: lightboxOpen, openLightbox } = useLightbox();
  const listReveal = useReveal(0.05);

  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className="eyebrow">Materials &amp; Finishes</span>
            <h1 className={styles.title}>
              Finishes shaped by{' '}
              <span className="serif-gold">texture &amp; craft.</span>
            </h1>
          </div>
          <p className={styles.lead}>
            Every surface we install—oak veneers, matte architectural paints, herringbone planks,
            large-format tile, epoxy coatings, and exterior soffits—is supplied and fitted as part
            of your Khinda Limited project scope. No catalogue fluff; just honest finishes built
            to perform.
          </p>
        </div>
      </section>

      {/* Tactile Material Library Spreads */}
      <section className={styles.library}>
        <div
          ref={listReveal.ref}
          className={`container reveal ${listReveal.visible ? 'is-visible' : ''}`}
        >
          {materialSpreads.map((spread, idx) => (
            <article key={spread.id} className={styles.spread}>
              <div className={styles.spreadHeader}>
                <div className={styles.spreadMeta}>
                  <span className={styles.idx}>{spread.index}</span>
                  <span className={styles.eyebrow}>{spread.eyebrow}</span>
                </div>
                <h2 className={styles.spreadTitle}>{spread.title}</h2>
              </div>

              <div className={styles.spreadGrid}>
                <div className={styles.mediaCol}>
                  <AutoSlideshow
                    slides={spread.slides}
                    interval={4500 + (idx % 3) * 400}
                    aspectRatio={idx === 2 ? '16 / 10' : '4 / 3'}
                    showCaption
                    pausedExternal={lightboxOpen}
                    onOpenLightbox={(slides, i) => openLightbox(slides, i)}
                    label={`${spread.title} material slideshow`}
                  />
                </div>

                <div className={styles.specCol}>
                  <p className={styles.subtitle}>{spread.subtitle}</p>
                  <p className={styles.desc}>{spread.description}</p>

                  <div className={styles.specBlock}>
                    <div className={styles.specLabel}>Finishes &amp; Surfaces</div>
                    <ul className={styles.specList}>
                      {spread.textures.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.appTags}>
                    {spread.applications.map((app) => (
                      <span key={app} className={styles.appTag}>
                        {app}
                      </span>
                    ))}
                  </div>

                  <div className={styles.spreadActions}>
                    <Link
                      to={`/portfolio?category=${encodeURIComponent(spread.portfolioCategory)}`}
                      className="text-link"
                    >
                      View Installed Work <ArrowRight size={13} />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(spread.quoteOption)}`}
                      className="btn btn--outline-dark"
                    >
                      Discuss Finishes
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3-Step Horizontal Workflow */}
      <section className={styles.stepsSection}>
        <div className="container">
          <div className={styles.stepsHeader}>
            <span className="eyebrow">How Selection Works</span>
            <h2>
              Discuss, align, <span className="serif-gold">install cleanly.</span>
            </h2>
          </div>

          <div className={styles.stepsGrid}>
            {materialProcess.map((step) => (
              <div key={step.index} className={styles.step}>
                <span className={styles.stepNum}>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
