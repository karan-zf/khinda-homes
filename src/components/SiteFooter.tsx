import { Link } from 'react-router-dom';
import { contactInfo } from '../data/contact';
import styles from './SiteFooter.module.css';

const SiteFooter = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logoLink} aria-label="Khinda Limited Home">
              <img src="/assets/logo/kh-logo-light.png" alt="Khinda Limited" />
            </Link>
            <p className={styles.brandTag}>
              Precision Millwork · Painting · Flooring
              <br />
              Renovations &amp; Exterior Finishing
              <br />
              Alberta &amp; British Columbia
            </p>
          </div>

          <div>
            <div className={styles.colTitle}>Pages</div>
            <ul className={styles.linkList}>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/products">Products &amp; Finishes</Link>
              </li>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>Core Trades</div>
            <ul className={styles.linkList}>
              <li>
                <Link to="/services/millwork">Millwork &amp; Cabinetry</Link>
              </li>
              <li>
                <Link to="/services/painting">Painting &amp; Wall Finishing</Link>
              </li>
              <li>
                <Link to="/services/flooring">Flooring &amp; Tiling</Link>
              </li>
              <li>
                <Link to="/services/renovations">Renovations &amp; Basements</Link>
              </li>
              <li>
                <Link to="/services/exteriors">Exterior Finishing</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>Fort McMurray · AB</div>
            <div className={styles.contactStack}>
              <a
                href={contactInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contactInfo.street}
                <br />
                {contactInfo.cityProvincePostal}
                <br />
                {contactInfo.country}
              </a>
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              <a
                href={contactInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
              >
                {contactInfo.socialMedia}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Khinda Limited. All rights reserved.
          </p>

          <div className={styles.credentials}>
            Licensed · Insured · WCB-Covered · Serving AB &amp; BC
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
