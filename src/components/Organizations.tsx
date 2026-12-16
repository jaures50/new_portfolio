import { useLanguage } from '../LanguageContext';

// Replace the draft names in i18n.ts and add approved logo/avatar paths here.
const draftOrganizations = [
  { id: 'stage', icon: 'bi-building', imagePath: '' },
  { id: 'company', icon: 'bi-shop', imagePath: '' },
  { id: 'individual', icon: 'bi-person', imagePath: '' },
] as const;

const Organizations = () => {
  const { copy } = useLanguage();

  return (
    <section className="organizations-section" aria-labelledby="organizations-title">
      <div className="section-heading">
        <p className="eyebrow"><span>+</span> {copy.organizations.eyebrow}</p>
        <h2 id="organizations-title">
          {copy.organizations.title}<br /><em>{copy.organizations.highlight}</em>
        </h2>
        <p className="organizations-intro">{copy.organizations.intro}</p>
      </div>
      <div className="organizations-grid">
        {draftOrganizations.map((organization) => (
          <article className="organization-card" key={organization.id}>
            <div className={`organization-visual${organization.id === 'individual' ? ' is-person' : ''}`}>
              {organization.imagePath ? (
                <img className="organization-image" src={organization.imagePath} alt="" loading="lazy" />
              ) : (
                <>
                  <i className={`bi ${organization.icon}`} aria-hidden="true" />
                  <span>{copy.organizations.imageHints[organization.id]}</span>
                </>
              )}
            </div>
            <div className="organization-caption">
              <h3>{copy.organizations.drafts[organization.id]}</h3>
              <span>{copy.organizations[organization.id]}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Organizations;
