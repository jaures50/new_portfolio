import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

const portfolioItems = [
  { id: 1, title: 'AlloJaures', category: 'logos', imageUrl: '/assets/img/Canva/logo1.jpg' },
  { id: 2, title: 'Carte de visite · recto', category: 'cartes', imageUrl: '/assets/img/Canva/carte_face1.png' },
  { id: 3, title: 'Sparow Parfum', category: 'logos', imageUrl: '/assets/img/Canva/logo5.jpg' },
  { id: 4, title: 'Événement COP30 · 01', category: 'affiches', imageUrl: '/assets/img/Canva/affiche7.jpg' },
  { id: 5, title: 'Événement COP30 · 02', category: 'affiches', imageUrl: '/assets/img/Canva/affiche8.jpg' },
  { id: 6, title: 'Anif', category: 'affiches', imageUrl: '/assets/img/Canva/affiche9.jpg' },
  { id: 7, title: 'Machine de riz', category: 'affiches', imageUrl: '/assets/img/Canva/affiche10.jpg' },
  { id: 8, title: 'Guide du charbon propre', category: 'affiches', imageUrl: '/assets/img/Canva/affiche11.jpg' },
  { id: 9, title: 'Selos', category: 'affiches', imageUrl: '/assets/img/Canva/affiche2.jpg' },
  { id: 10, title: 'Agricultures Services', category: 'affiches', imageUrl: '/assets/img/Canva/affiche3.jpg' },
  { id: 11, title: 'Réveillon 2025 · 01', category: 'affiches', imageUrl: '/assets/img/Canva/affiche4.jpg' },
  { id: 12, title: 'Réveillon 2025 · 02', category: 'affiches', imageUrl: '/assets/img/Canva/affiche5.jpg' },
  { id: 13, title: 'Réveillon 2025 · 03', category: 'affiches', imageUrl: '/assets/img/Canva/affiche6.jpg' },
  { id: 14, title: 'Cosmétique Boutiques', category: 'logos', imageUrl: '/assets/img/Canva/logo8.jpg' },
  { id: 15, title: 'CIAI Vertes', category: 'web', imageUrl: '/assets/img/Canva/site1.png' },
  { id: 16, title: 'MessanAgro', category: 'logos', imageUrl: '/assets/img/Canva/logo2.jpg' },
  { id: 17, title: 'Rosaline', category: 'logos', imageUrl: '/assets/img/Canva/logo3.jpg' },
  { id: 18, title: 'Marie-Flaubert', category: 'logos', imageUrl: '/assets/img/Canva/logo4.jpg' },
  { id: 19, title: 'SellBook', category: 'logos', imageUrl: '/assets/img/Canva/Logo6.jpg' },
  { id: 20, title: 'Blaise Arius Zogba', category: 'logos', imageUrl: '/assets/img/Canva/logo7.jpg' },
  { id: 21, title: 'Bâche événementielle', category: 'baches', imageUrl: '/assets/img/Canva/bache1.jpg' },
  { id: 22, title: 'Carte de visite · verso', category: 'cartes', imageUrl: '/assets/img/Canva/carte_face2.png' },
] as const;

const filterIds = ['all', 'web', 'logos', 'affiches', 'cartes', 'baches'] as const;

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filterIds)[number]>('all');
  const { copy } = useLanguage();
  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <section className="section section-work page-section" aria-labelledby="projects-title">
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow"><span>02</span> / {copy.projects.eyebrow}</p>
          <h1 id="projects-title">{copy.projects.title}<br /><em>{copy.projects.highlight}</em></h1>
        </div>
        <p className="section-aside">{copy.projects.intro}</p>
      </div>

      <div className="filter-list" role="group" aria-label={copy.projects.filterLabel}>
        {filterIds.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? 'filter-button is-selected' : 'filter-button'}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {copy.projects.filters[filter]}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          className="project-grid"
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {filteredItems.map((item, index) => {
            const titleKey = item.id as keyof typeof copy.projects.projectTitles;
            const title = copy.projects.projectTitles[titleKey] ?? item.title;

            return (
              <motion.a
                className="project-card"
                href={item.imageUrl}
                key={item.id}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.projects.openProject} ${title} ${copy.projects.newTab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.2) }}
              >
                <span className="project-image-wrap">
                  <img src={item.imageUrl} alt={title} loading="lazy" />
                  <span className="project-open" aria-hidden="true">↗</span>
                </span>
                <span className="project-caption">
                  <span>
                    <strong>{title}</strong>
                    <small>{copy.projects.categories[item.category]}</small>
                  </span>
                  <span className="project-number">{String(item.id).padStart(2, '0')}</span>
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
