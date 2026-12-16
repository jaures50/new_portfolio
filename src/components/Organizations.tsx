import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';

type Organization = {
  id: 'stage' | 'company' | 'individual' | 'school';
  name: string;
  icon: string;
  imagePath: string;
};

const organizations: Organization[] = [
  {
    id: 'school',
    name: 'EIG',
    icon: 'bi-building',
    imagePath: '/assets/img/person/eig.jpeg',
  },
  {
    id: 'stage',
    name: 'DGI',
    icon: 'bi-building',
    imagePath: '/assets/img/person/dgi.jpeg',
  },
  {
    id: 'company',
    name: 'AFeDDA',
    icon: 'bi-building',
    imagePath: '/assets/img/person/afedda.jpeg',
  },
  {
    id: 'company',
    name: 'CIAI VERTES',
    icon: 'bi-building',
    imagePath: '/assets/img/person/ciaivertes.jpeg',
  },
  {
    id: 'company',
    name: 'Ovinode',
    icon: 'bi-building',
    imagePath: '/assets/img/person/ovinode.png',
  },
  {
    id: 'company',
    name: 'DataFret',
    icon: 'bi-building',
    imagePath: '/assets/img/person/datafret.webp',
  },
];

const Organizations = () => {
  const { copy } = useLanguage();
  const [preview, setPreview] = useState<Organization | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (preview && !dialog.open) {
      dialog.showModal();
    } else if (!preview && dialog.open) {
      dialog.close();
    }
  }, [preview]);

  if (organizations.length === 0) return null;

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
        {organizations.map((organization) => (
          <article className="organization-card" key={`${organization.id}-${organization.name}`}>
            {organization.imagePath ? (
              <button
                className="organization-visual organization-preview-button"
                type="button"
                onClick={() => setPreview(organization)}
                aria-label={`${organization.name} — ${copy.organizations.enlarge}`}
              >
                <img
                  className="organization-image"
                  src={organization.imagePath}
                  alt=""
                  loading="lazy"
                />
                <span className="organization-zoom-label">
                  <i className="bi bi-zoom-in" aria-hidden="true" /> {copy.organizations.enlarge}
                </span>
              </button>
            ) : (
              <div className="organization-visual">
                <i className={`bi ${organization.icon}`} aria-hidden="true" />
              </div>
            )}
            <div className="organization-caption">
              <h3>{organization.name}</h3>
              <span>{copy.organizations[organization.id]}</span>
            </div>
          </article>
        ))}
      </div>
      <dialog
        className="organization-lightbox"
        ref={dialogRef}
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setPreview(null);
        }}
      >
        {preview && (
          <>
            <button
              className="organization-lightbox-close"
              type="button"
              aria-label={copy.organizations.closePreview}
              onClick={() => setPreview(null)}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
            <figure>
              <img src={preview.imagePath} alt={preview.name} />
              <figcaption>{preview.name}</figcaption>
            </figure>
          </>
        )}
      </dialog>
    </section>
  );
};

export default Organizations;
