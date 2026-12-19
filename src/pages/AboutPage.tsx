import { Link } from 'react-router-dom';
import { companySpecs, serviceAreasByProvince } from '../data/contact';
import { verticalShowcasePools } from '../data/media';
import { testimonials } from '../data/testimonials';
import { useLightbox } from '../context/LightboxContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReveal } from '../hooks/useReveal';
import AutoSlideshow from '../components/AutoSlideshow';
import { ArrowRight } from '../components/Icons';
import styles from './AboutPage.module.css';

const AboutPage = () => {
  useDocumentTitle(
    'About Us | Khinda Limited — Millwork, Painting & Flooring',
    'Khinda Limited is a licensed, insured, and WCB-covered family-owned company specializing in precision millwork, professional painting, and quality flooring across Alberta and British Columbia.'
  );

  const { isOpen: lightboxOpen, openLightbox } = useLightbox();
  const crewReveal = useReveal(0.08);
  const voicesReveal = useReveal(0.08);

  return (
    <div className={styles.page}>
      {/* Editorial Story Header */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className="eyebrow">About Khinda Limited</span>
            <h1 className={styles.title}>
              Built on trust.{' '}
              <span className="serif-gold">Finished with care.</span>
            </h1>
            <p className={styles.lead}>
              Khinda Limited is a licensed, insured, and WCB-covered family-owned company
              specializing in <strong>precision millwork</strong>,{' '}
              <strong>professional painting</strong>, and <strong>quality flooring</strong>—serving
              communities across Alberta and British Columbia.
            </p>
            <p className={styles.body}>
              Built on trust and quality craftsmanship, our primary focus is delivering custom
              millwork, clean interior painting, and lasting flooring installations. As supporting
              capabilities, we also handle residential renovations, basement development, tiling,
              and exterior finishing.
            </p>
            <p className={styles.body}>
              From our Fort McMurray office, we focus on clear communication, reliable timelines,
              and results that meet expectations—from targeted upgrades to full finishing scopes.
            </p>
            <div className={styles.introActions}>
              <Link to="/services" className="btn btn--ink">
                Explore Services
                <ArrowRight size={13} />
              </Link>
              <Link to="/contact" className="btn btn--outline-dark">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className={styles.specColumn}>
            <div className={styles.specCard}>
              <div className={styles.specHeader}>Company Profile</div>
              <dl>
                {companySpecs.map((spec) => (
                  <div key={spec.label} className={styles.specRow}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={styles.introPlate}>
              <img
                src="/assets/company-opt/IMG_5755.jpg"
                alt="Wood-paneled curved staircase atrium finished by Khinda Limited"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Hands-On Crew Showcase */}
      <section className={styles.crewBand}>
        <div
          ref={crewReveal.ref}
          className={`container ${styles.crewGrid} reveal ${crewReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.crewMedia}>
            <AutoSlideshow
              slides={verticalShowcasePools.craftsmanship}
              interval={4600}
              aspectRatio="4 / 3"
              objectPosition="center 25%"
              showCaption
              pausedExternal={lightboxOpen}
              onOpenLightbox={(slides, i) => openLightbox(slides, i)}
              label="Khinda Limited team on site"
            />
          </div>
          <div className={styles.crewCopy}>
            <span className="eyebrow eyebrow--light">On the Job</span>
            <h2 className={styles.crewTitle}>
              Craftsmanship measured{' '}
              <span className="serif-gold-light">millimetre by millimetre.</span>
            </h2>
            <p>
              Real finishing quality is earned on site: plumb door jambs, laser-aligned casings,
              level base cabinetry, careful masking, and spotless final walkthroughs. Every trade
              remains accountable to the final result.
            </p>
            <Link to="/portfolio?category=Craftsmanship" className="text-link text-link--light">
              View On-Site Photography <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* Areas We Serve — Two Provinces */}
      <section className={styles.areasSection}>
        <div className="container">
          <div className={styles.areasHeader}>
            <span className="eyebrow">Service Areas</span>
            <h2 className={styles.areasTitle}>
              Serving <span className="serif-gold">Alberta &amp; British Columbia.</span>
            </h2>
            <p className={styles.areasSub}>
              Operating from our office in Fort McMurray, Alberta, we deliver precision millwork,
              painting, flooring, and finishing services across two provinces.
            </p>
          </div>
          <div className={styles.provincesGrid}>
            {serviceAreasByProvince.map((group) => (
              <div key={group.code} className={styles.provinceColumn}>
                <div className={styles.provinceHeader}>
                  <h3 className={styles.provinceHeading}>{group.province}</h3>
                  <span className={styles.provinceCode}>{group.code}</span>
                </div>
                <ul className={styles.cityList}>
                  {group.locations.map((city) => (
                    <li key={city}>{city}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className={styles.testimonials}>
        <div
          ref={voicesReveal.ref}
          className={`container reveal ${voicesReveal.visible ? 'is-visible' : ''}`}
        >
          <div className={styles.voicesHeader}>
            <span className="eyebrow">Client Reviews</span>
            <h2 className={styles.voicesTitle}>
              Quiet <span className="serif-gold">confidence.</span>
            </h2>
          </div>
          <div className={styles.voicesGrid}>
            {testimonials.map((t) => (
              <figure key={t.id} className={styles.voiceCard}>
                <blockquote>“{t.text}”</blockquote>
                <figcaption>
                  <span className={styles.rule} />
                  <span>{t.author}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
