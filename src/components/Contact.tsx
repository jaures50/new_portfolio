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
        <a className="button button-primary contact-email" href="mailto:jaureszogba@gmail.com">
          {copy.contact.email} <span aria-hidden="true">↗</span>
        </a>
        <div className="contact-details">
          <a href="tel:+2290145413233">
            <i className="bi bi-telephone" aria-hidden="true" /> {copy.contact.phone}: +229 01 45 41 32 33
          </a>
          <span><i className="bi bi-geo-alt" aria-hidden="true" /> {copy.contact.location}</span>
        </div>
        <div className="social-links" aria-label={copy.contact.social}>
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              <i className={`bi ${link.icon}`} aria-hidden="true" /> {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <span className="contact-monogram" aria-hidden="true">JZ.</span>
    </section>
  );
};

export default Contact;
