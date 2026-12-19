import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight } from './Icons';
import styles from './SiteHeader.module.css';

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const SiteHeader = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark transparent header only on routes whose top band is full-bleed dark
  const hasDarkHero =
    pathname === '/' || pathname === '/contact' || pathname.startsWith('/services/');
  const useLightSurface = !menuOpen && (!hasDarkHero || scrolled);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`${styles.header} ${useLightSurface ? styles.solid : styles.overlay}`}
      >
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.brand} aria-label="Khinda Limited — Home">
            <img
              src={
                useLightSurface
                  ? '/assets/logo/kh-logo-transparent.png'
                  : '/assets/logo/kh-logo-light.png'
              }
              alt="Khinda Limited"
              className={styles.logoImg}
            />
          </Link>

          <nav className={styles.nav} aria-label="Primary navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link to="/contact" className="btn btn--gold">
              Request Quote
              <ArrowRight size={13} />
            </Link>

            <button
              type="button"
              className={`${styles.menuToggle} ${menuOpen ? styles.menuOpen : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.drawerInner}>
          <div className={styles.drawerEyebrow}>Explore Khinda Limited</div>
          <nav className={styles.drawerNav} aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles.drawerLink} ${isActive ? styles.drawerActive : ''}`
              }
            >
              <span className={styles.drawerIdx}>01</span>
              Home
            </NavLink>
            {navLinks.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.drawerLink} ${isActive ? styles.drawerActive : ''}`
                }
              >
                <span className={styles.drawerIdx}>0{idx + 2}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.drawerFooter}>
            <Link to="/contact" className="btn btn--gold">
              Start a Project
              <ArrowRight size={14} />
            </Link>
            <p className={styles.drawerTag}>Millwork · Painting · Flooring · AB &amp; BC</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SiteHeader;
