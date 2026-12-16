import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const icons = ['bi-code-slash', 'bi-palette', 'bi-lightbulb'];

const About = () => {
  const { copy } = useLanguage();

  return (
    <section className="section section-about page-section" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow"><span>01</span> / {copy.about.eyebrow}</p>
        <h1 id="about-title">{copy.about.title}<br /><em>{copy.about.highlight}</em></h1>
      </div>
      <div className="about-grid">
        <motion.div
          className="about-lead"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="large-copy">{copy.about.lead}</p>
          <p className="body-copy">{copy.about.description}</p>
          <Link className="text-link" to="/resume">
            {copy.about.link} <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>
        <div className="about-details">
          {copy.about.steps.map((step, index) => (
            <div className="detail-row" key={step.title}>
              <span className="detail-number">{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{step.title}</h2><p>{step.description}</p></div>
              <i className={`bi ${icons[index]}`} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
