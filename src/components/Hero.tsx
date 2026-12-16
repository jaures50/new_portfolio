import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const Hero = () => {
  const { copy } = useLanguage();

  return (
  <section className="hero-section" aria-labelledby="home-title">
    <div className="hero-glow" aria-hidden="true" />
    <div className="hero-content">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow hero-eyebrow"><span /> {copy.home.eyebrow}</p>
        <h1 id="home-title">Jaurès <em>Zogba</em></h1>
        <p className="hero-role">{copy.home.role}</p>
        <p className="hero-intro">{copy.home.intro}</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/projects">
            {copy.home.projects} <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link light-link" to="/contact">
            {copy.home.contact} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="hero-meta">
          <span><i className="bi bi-geo-alt" aria-hidden="true" /> {copy.home.location}</span>
          <span><i className="bi bi-circle-fill availability-dot" aria-hidden="true" /> {copy.home.focus}</span>
        </div>
      </motion.div>

      <motion.div
        className="hero-portrait-wrap"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <div className="portrait-orbit" aria-hidden="true" />
        <img
          className="hero-portrait"
          src="/assets/img/profile-img2.png"
          alt={copy.home.portrait}
          fetchPriority="high"
        />
        <div className="portrait-caption">
          <span className="caption-mark">JZ.</span>
          <span>{copy.home.caption}</span>
        </div>
      </motion.div>
    </div>
  </section>
  );
};

export default Hero;
