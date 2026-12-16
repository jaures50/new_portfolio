import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const icons = ['bi-code-slash', 'bi-vector-pen', 'bi-hdd', 'bi-camera-video', 'bi-play-btn'];

const Services = () => {
  const { copy } = useLanguage();

  return (
    <section className="section section-services page-section" aria-labelledby="services-title">
      <div className="section-heading">
        <p className="eyebrow"><span>04</span> / {copy.services.eyebrow}</p>
        <h1 id="services-title">{copy.services.title}<br /><em>{copy.services.highlight}</em></h1>
      </div>
      <div className="services-grid">
        {copy.services.items.map((service, index) => (
          <motion.article
            className="service-card"
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
          >
            <div className="service-topline">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <i className={`bi ${icons[index]}`} aria-hidden="true" />
            </div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <div className="service-tags">
              {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </motion.article>
        ))}
      </div> 
      <Link className="button bordure button-primary services-cta" to="/contact">
        {copy.services.cta} <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
};

export default Services;
