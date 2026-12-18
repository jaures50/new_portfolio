import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import GlassPrismScene from './GlassPrismScene';

const featuredProjects = [
  { name: 'AFeDDA', category: 'web', imageUrl: '/assets/img/Canva/site2.png' },
  { name: 'CIAI Vertes', category: 'web', imageUrl: '/assets/img/Canva/site1.png' },
  { name: 'ALLOJAURES', category: 'logos', imageUrl: '/assets/img/Canva/logo1.jpg' },
] as const;

const Hero = () => {
  const { copy } = useLanguage();

  return (
    <>
      <section className="hero-section" aria-labelledby="home-title">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> {copy.home.eyebrow}</p>
            <h1 id="home-title">Jaurès <em>Zogba</em></h1>
            <p className="hero-role">{copy.home.role}</p>
            <p className="hero-intro">{copy.home.intro}</p>
            <div className="hero-actions">
              <Link className="button bordure button-primary" to="/projects">
                {copy.home.projects} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link light-link" to="/contact">
                {copy.home.contact} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <GlassPrismScene />
            <img
              className="hero-portrait"
              src="/assets/img/profile-img2.png"
              alt={copy.home.portrait}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section section-work home-featured" aria-labelledby="featured-projects-title">
        <div className="section-heading work-heading">
          <div>
            <p className="eyebrow"><span>+</span> {copy.home.featuredEyebrow}</p>
            <h2 id="featured-projects-title">
              {copy.home.featuredTitle}<br /><em>{copy.home.featuredHighlight}</em>
            </h2>
          </div>
        </div>

        <div className="project-grid home-featured-grid">
          {featuredProjects.map((project, index) => (
            <a
              className="project-card"
              href={project.imageUrl}
              key={project.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.projects.openProject} ${project.name} ${copy.projects.newTab}`}
            >
              <span className={`project-image-wrap home-featured-image${project.category === 'web' ? ' home-featured-poster' : ''}`}>
                <img src={project.imageUrl} alt={project.name} loading="lazy" />
                <span className="project-open" aria-hidden="true">↗</span>
              </span>
              <span className="project-caption">
                <span>
                  <strong>{project.name}</strong>
                  <small>{copy.projects.categories[project.category]}</small>
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="home-featured-actions">
          <Link className="button bordure button-primary" to="/projects">
            {copy.home.allProjects} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Hero;
