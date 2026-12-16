import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import Organizations from './Organizations';

const Resume = () => {
  const { copy } = useLanguage();

  return (
    <section className="section section-resume page-section" aria-labelledby="resume-title">
      <div className="section-heading">
        <p className="eyebrow"><span>03</span> / {copy.resume.eyebrow}</p>
        <h1 id="resume-title">{copy.resume.title}<br /><em>{copy.resume.highlight}</em></h1>
      </div>
      <p className="resume-intro">{copy.resume.intro}</p>
      <div className="resume-grid">
        <div className="timeline">
          {copy.resume.experiences.map((experience, index) => (
            <motion.article
              className="timeline-item"
              key={experience.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-topline">
                <span>{experience.company}</span>
                <time>{experience.period}</time>
              </div>
              <h2>{experience.title}</h2>
              <p>{experience.description}</p>
              {experience.link && (
                <a className="text-link" href={experience.link} target="_blank" rel="noopener noreferrer">
                  {copy.resume.visit} <span aria-hidden="true">↗</span>
                </a>
              )}
            </motion.article>
          ))}
        </div>
        <aside className="education-card">
          <p className="eyebrow"><span>+</span> {copy.resume.education}</p>
          {copy.resume.educationItems.map((education) => (
            <div className="education-entry" key={education.degree}>
              <span className="education-year">{education.period}</span>
              <h2>{education.degree}</h2>
              <p>{education.institution}</p>
            </div>
          ))}
          <a
            className="text-link"
            href="https://drive.google.com/drive/folders/1DWHh_p4kZHPedpNW3d6PSGaBjZPHiGvR?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.resume.cv} <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
      <Organizations />
    </section>
  );
};

export default Resume;
