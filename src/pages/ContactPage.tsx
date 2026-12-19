import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { contactInfo } from '../data/contact';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ArrowRight, CheckIcon } from '../components/Icons';
import styles from './ContactPage.module.css';

const serviceOptions = [
  'Millwork & Cabinetry',
  'Painting & Wall Finishing',
  'Flooring & Tiling',
  'Residential Renovation / Basement',
  'Exterior / Decks, Fencing & Siding',
  'Multiple Trades / Full Finishing',
];

const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactPage = () => {
  useDocumentTitle(
    'Contact Us | Khinda Limited — Millwork, Painting & Flooring',
    'Contact Khinda Limited for precision millwork, professional painting, and quality flooring across Alberta and British Columbia. Head office in Fort McMurray, AB.'
  );

  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(serviceOptions[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'server' | 'mailto' | null>(null);
  const [copied, setCopied] = useState(false);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const requested = searchParams.get('service');
    if (requested && serviceOptions.includes(requested)) {
      setService(requested);
    }
  }, [searchParams]);

  const formattedBody = () =>
    [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Email: ${email.trim()}`,
      `Service: ${service}`,
      '',
      'Project Details:',
      message.trim(),
    ].join('\n');

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${service} (${name.trim() || 'Website'})`
    );
    return `mailto:${contactInfo.email}?subject=${subject}&body=${encodeURIComponent(
      formattedBody()
    )}`;
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${contactInfo.email}\nSubject: Project Inquiry — ${service}\n\n${formattedBody()}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief description of your project (at least 10 characters).');
      return;
    }

    if (FORM_ENDPOINT) {
      setSubmitting(true);
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            service,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSubmittedMode('server');
      } catch {
        setError(
          `We could not send your enquiry right now. Please email ${contactInfo.email} or call ${contactInfo.phone}.`
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmittedMode('mailto');
  };

  return (
    <div className={styles.page}>
      {/* Compact Dark Editorial Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className="eyebrow eyebrow--light">Contact Us</span>
            <h1 className={styles.title}>
              One team, <span className="serif-gold-light">clear conversation.</span>
            </h1>
            <p className={styles.lead}>
              Reach out to discuss precision millwork, professional painting, and quality
              flooring—plus supporting renovations and exterior finishing—across Alberta and
              British Columbia.
            </p>
          </div>

          <div className={styles.quickStrip}>
            <div className={styles.quickCell}>
              <span>Telephone</span>
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
            </div>
            <div className={styles.quickCell}>
              <span>Email</span>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </div>
            <div className={styles.quickCell}>
              <span>Instagram</span>
              <a
                href={contactInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contactInfo.socialMedia}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className={styles.main}>
        <div className={`container ${styles.grid}`}>
          {/* Left: Office Card + Drafting Location Graphic */}
          <div className={styles.officeCard}>
            <div className={styles.mapWrap}>
              {showMap ? (
                <iframe
                  title="Khinda Limited Office — 107-242C Powder Dr, Fort McMurray AB T9K 0B6"
                  src={contactInfo.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className={styles.mapFallback}>
                  <div className={styles.mapGridLines} aria-hidden="true" />
                  <svg className={styles.mapRings} viewBox="0 0 360 220" aria-hidden="true">
                    <circle cx="180" cy="110" r="36" fill="none" stroke="rgba(191,145,71,0.42)" strokeWidth="1" />
                    <circle cx="180" cy="110" r="76" fill="none" stroke="rgba(20,25,32,0.1)" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="180" cy="110" r="120" fill="none" stroke="rgba(20,25,32,0.06)" strokeWidth="1" />
                  </svg>
                  <div className={styles.mapPinCard}>
                    <span className={styles.mapEyebrow}>Fort McMurray · Alberta</span>
                    <span className={styles.mapAddress}>107-242C Powder Dr, T9K 0B6</span>
                    <div className={styles.mapActions}>
                      <button
                        type="button"
                        className={styles.mapBtn}
                        onClick={() => setShowMap(true)}
                      >
                        Load Map
                      </button>
                      <span aria-hidden="true">·</span>
                      <a
                        href={contactInfo.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mapBtn}
                      >
                        Open in Apple Maps
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.officeBody}>
              <div className={styles.officeMeta}>
                <span>01 / Office</span>
                <span>Alberta</span>
              </div>
              <h2>Fort McMurray</h2>
              <p className={styles.officeDesc}>
                Office in Fort McMurray, Alberta — serving Alberta and British Columbia.
              </p>

              <dl className={styles.detailsList}>
                <div className={styles.detailRow}>
                  <dt>Address</dt>
                  <dd>
                    <a
                      href={contactInfo.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      {contactInfo.street}
                      <br />
                      {contactInfo.cityProvincePostal}
                      <br />
                      {contactInfo.country}
                    </a>
                  </dd>
                </div>
                <div className={styles.detailRow}>
                  <dt>Telephone</dt>
                  <dd>
                    <a href={contactInfo.phoneHref} className={styles.goldLink}>
                      {contactInfo.phone}
                    </a>
                  </dd>
                </div>
                <div className={styles.detailRow}>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contactInfo.email}`} className={styles.inlineLink}>
                      {contactInfo.email}
                    </a>
                  </dd>
                </div>
                <div className={styles.detailRow}>
                  <dt>Hours</dt>
                  <dd>
                    {contactInfo.officeHoursLines.map((line) => (
                      <span key={line} className={styles.hourLine}>
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className={styles.detailRow}>
                  <dt>Follow Us</dt>
                  <dd>
                    <a
                      href={contactInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      {contactInfo.socialMedia}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className={styles.officeButtons}>
                <a
                  href={contactInfo.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-dark"
                >
                  Get Directions
                  <ArrowRight size={13} />
                </a>
                <a href={contactInfo.phoneHref} className="btn btn--gold">
                  Call Office
                </a>
              </div>
            </div>
          </div>

          {/* Right: Project Inquiry Form */}
          <div className={styles.formCard}>
            <span className="eyebrow">Request a Quote</span>
            <h2 className={styles.formTitle}>Tell us about your project.</h2>
            <p className={styles.formSubtitle}>
              Share your scope, preferred service, and timeline. Prepare your message below and
              send it directly to{' '}
              <a href={`mailto:${contactInfo.email}`} className={styles.inlineLink}>
                {contactInfo.email}
              </a>
              .
            </p>

            {submittedMode ? (
              <div className={styles.successBox} role="status">
                <div className={styles.successIcon}>
                  <CheckIcon size={18} />
                </div>
                <h3>
                  {submittedMode === 'server' ? 'Inquiry Sent' : 'Inquiry Ready to Send'}
                </h3>
                {submittedMode === 'server' ? (
                  <p>
                    Thank you, <strong>{name}</strong>. Your inquiry for{' '}
                    <strong>{service}</strong> has been submitted to Khinda Limited. You can also
                    reach us directly at{' '}
                    <a href={contactInfo.phoneHref} className={styles.inlineLink}>
                      {contactInfo.phone}
                    </a>
                    .
                  </p>
                ) : (
                  <p>
                    Thank you, <strong>{name}</strong>. Because this site does not yet have a
                    connected mail server, your message for <strong>{service}</strong> has been
                    prepared for your email app. Click below to open it, copy the formatted
                    details, or call{' '}
                    <a href={contactInfo.phoneHref} className={styles.inlineLink}>
                      {contactInfo.phone}
                    </a>
                    .
                  </p>
                )}
                <div className={styles.successActions}>
                  {submittedMode === 'mailto' && (
                    <>
                      <a href={mailtoHref()} className="btn btn--gold">
                        Open in Email App
                        <ArrowRight size={13} />
                      </a>
                      <button
                        type="button"
                        className="btn btn--outline-dark"
                        onClick={handleCopyDetails}
                      >
                        {copied ? 'Copied Details' : 'Copy Details'}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setSubmittedMode(null)}
                  >
                    {submittedMode === 'server' ? 'Send Another' : 'Edit Inquiry'}
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {error && (
                  <div className={styles.errorBanner} role="alert">
                    {error}
                  </div>
                )}
                <div className={styles.row2}>
                  <label className={styles.field}>
                    <span className={styles.label}>Name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Phone</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(780) 000-0000"
                    />
                  </label>
                </div>

                <div className={styles.row2}>
                  <label className={styles.field}>
                    <span className={styles.label}>Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Service Needed</span>
                    <select value={service} onChange={(e) => setService(e.target.value)}>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>Project Details / Scope *</span>
                  <textarea
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Rooms or spaces involved, finish ideas, location, target timeline..."
                  />
                </label>

                <div className={styles.formFoot}>
                  <button type="submit" className="btn btn--gold" disabled={submitting}>
                    {submitting
                      ? 'Sending...'
                      : FORM_ENDPOINT
                        ? 'Send Inquiry'
                        : 'Prepare Inquiry'}
                    <ArrowRight size={13} />
                  </button>
                  <span className={styles.formNote}>
                    {FORM_ENDPOINT ? 'Direct email: ' : 'Opens via your email app · '}
                    <a href={`mailto:${contactInfo.email}`} className={styles.inlineLink}>
                      {contactInfo.email}
                    </a>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
