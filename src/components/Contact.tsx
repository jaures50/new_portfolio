import { useLanguage } from '../LanguageContext';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/jaures50', icon: 'bi-github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaur%C3%A8s-zogba-6a47282a3/', icon: 'bi-linkedin' },
];

const Contact = () => {
  const { copy } = useLanguage();

  return (
    <section className="section section-contact page-section" aria-labelledby="contact-title">
      <div className="contact-content">
        <p className="eyebrow"><span>05</span> / {copy.contact.eyebrow}</p>
        <h1 id="contact-title">{copy.contact.title}<br /><em>{copy.contact.highlight}</em></h1>
        <p className="contact-intro">{copy.contact.intro}</p>
        <div className="contact-actions">
          <a
            className="contact-action contact-action-whatsapp"
            href="https://wa.me/2290145413233"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
            {copy.contact.whatsapp}
            <span className="contact-action-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-action" href="mailto:jaureszogba@gmail.com">
            <i className="bi bi-envelope" aria-hidden="true" />
            {copy.contact.email}
            <span className="contact-action-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-action"
            href="tel:+2290145413233"
            aria-label={`${copy.contact.call}: +229 01 45 41 32 33`}
          >
            <i className="bi bi-telephone" aria-hidden="true" />
            {copy.contact.call}
            <span className="contact-action-number">+229 01 45 41 32 33</span>
          </a>
        </div>
        <div className="contact-details">
          <span><i className="bi bi-geo-alt" aria-hidden="true" /> {copy.contact.location}</span>
        </div>
        <div className="social-links" role="group" aria-label={copy.contact.social}>
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              <i className={`bi ${link.icon}`} aria-hidden="true" /> {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
