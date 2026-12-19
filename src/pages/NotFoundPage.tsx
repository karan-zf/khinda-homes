import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ArrowRight } from '../components/Icons';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  useDocumentTitle(
    'Page Not Found | Khinda Limited',
    'The requested page could not be found on Khinda Limited.',
    true
  );

  return (
    <section className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">404 · Page Not Found</span>
        <h1 className={styles.title}>
          We couldn&apos;t find <span className="serif-gold">that page.</span>
        </h1>
        <p className={styles.desc}>
          The link may have moved or been mistyped. Return to the homepage or jump directly to
          our services, portfolio, or contact details.
        </p>
        <div className={styles.actions}>
          <Link to="/" className="btn btn--ink">
            Return Home
            <ArrowRight size={13} />
          </Link>
          <Link to="/services" className="btn btn--outline-dark">
            Services
          </Link>
          <Link to="/portfolio" className="btn btn--outline-dark">
            Portfolio
          </Link>
          <Link to="/contact" className="btn btn--outline-dark">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
