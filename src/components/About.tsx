import { useState, type PointerEvent } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const icons = ['bi-code-slash', 'bi-palette', 'bi-lightbulb'];
const skillFilters = ['all', 'frontend', 'languages', 'tools', 'platforms'] as const;
const skillGridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};
const skillCardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};
const skills = [
  { name: 'React', category: 'frontend', icon: 'bi-code-slash', tone: 'react' },
  { name: 'TypeScript', category: 'languages', icon: 'bi-braces', tone: 'typescript' },
  { name: 'JavaScript', category: 'languages', icon: 'bi-filetype-js', tone: 'javascript' },
  { name: 'HTML', category: 'frontend', icon: 'bi-filetype-html', tone: 'html' },
  { name: 'CSS', category: 'frontend', icon: 'bi-filetype-css', tone: 'css' },
  { name: 'Python', category: 'languages', icon: 'bi-filetype-py', tone: 'python' },
  { name: 'Hooks', category: 'frontend', icon: 'bi-lightning', tone: 'hooks' },
  { name: 'Context API', category: 'frontend', icon: 'bi-diagram-3', tone: 'context' },
  { name: 'Redux', category: 'frontend', icon: 'bi-stack', tone: 'redux' },
  { name: 'Canva', category: 'tools', icon: 'bi-palette', tone: 'canva' },
  { name: 'Vite', category: 'tools', icon: 'bi-lightning-charge', tone: 'vite' },
  { name: 'YouTube', category: 'platforms', icon: 'bi-youtube', tone: 'youtube' },
  { name: 'Buzzsprout', category: 'platforms', icon: 'bi-mic', tone: 'buzzsprout' },
] as const;

const About = () => {
  const { copy } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeSkillFilter, setActiveSkillFilter] = useState<(typeof skillFilters)[number]>('all');
  const visibleSkills = activeSkillFilter === 'all'
    ? skills
    : skills.filter((skill) => skill.category === activeSkillFilter);

  const handleSkillPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
  };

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
      <motion.section
        className="about-skills"
        aria-labelledby="about-skills-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="about-skills-heading">
          <p className="eyebrow"><span>+</span> {copy.about.skillsEyebrow}</p>
          <h2 id="about-skills-title">{copy.about.skillsTitle}</h2>
          <p>{copy.about.skillsIntro}</p>
        </div>
        <div className="skill-filters" role="group" aria-label={copy.about.skillsFilterLabel}>
          {skillFilters.map((filter) => (
            <button
              className={activeSkillFilter === filter ? 'skill-filter is-selected' : 'skill-filter'}
              type="button"
              key={filter}
              onClick={() => setActiveSkillFilter(filter)}
              aria-pressed={activeSkillFilter === filter}
            >
              {copy.about.skillFilters[filter]}
            </button>
          ))}
        </div>
        <motion.div
          className="skill-grid"
          variants={skillGridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.12 }}
        >
          {visibleSkills.map((skill) => (
            <motion.article
              className="skill-card"
              key={skill.name}
              variants={skillCardVariants}
              layout={!shouldReduceMotion}
              whileHover={shouldReduceMotion ? undefined : {
                y: -4,
                scale: 1.015,
                transition: { duration: 0.18 },
              }}
              onPointerMove={handleSkillPointerMove}
            >
              <span className={`skill-card-icon skill-tone-${skill.tone}`} aria-hidden="true">
                <i className={`bi ${skill.icon}`} />
              </span>
              <strong>{skill.name}</strong>
              <span className="skill-card-category">{copy.about.skillCategories[skill.category]}</span>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>
    </section>
  );
};

export default About;
