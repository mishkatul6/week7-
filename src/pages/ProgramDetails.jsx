import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { programs } from '../data/programs';

/**
 * Dynamic program details page reading :id from URL params.
 */
function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find((item) => String(item.id) === id);

  if (!program) {
    return (
      <div className="program-details-page">
        <PageHeader
          badge="Not Found"
          title="Program Not Found"
          subtitle="We could not locate a program matching the requested ID."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Programs', to: '/programs' },
            { label: 'Unavailable' },
          ]}
        />

        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h2>Invalid or Missing Program ID</h2>
              <p>
                No program exists for ID <code>{id}</code>. Please return to the
                Programs directory to browse available tracks.
              </p>
              <Button to="/programs" variant="primary">
                Back to Programs
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="program-details-page">
      <PageHeader
        badge={program.category}
        title={program.title}
        subtitle={`${program.duration} • ${program.format}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Programs', to: '/programs' },
          { label: program.title },
        ]}
      />

      <section className="section">
        <div className="container details-layout">
          <div className="details-main">
            <div className="details-image-wrap">
              <img
                src={program.image}
                alt={program.title}
                className="details-image"
              />
            </div>

            <div className="details-card">
              <h2>About This Program</h2>
              <p className="details-description">{program.fullDescription}</p>

              <h3>Key Program Highlights</h3>
              <ul className="highlights-list">
                {program.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="details-sidebar">
            <div className="details-summary-card">
              <h3>Program Overview</h3>
              <dl className="summary-list">
                <div className="summary-item">
                  <dt>Category</dt>
                  <dd>{program.category}</dd>
                </div>
                <div className="summary-item">
                  <dt>Duration</dt>
                  <dd>{program.duration}</dd>
                </div>
                <div className="summary-item">
                  <dt>Format</dt>
                  <dd>{program.format}</dd>
                </div>
                <div className="summary-item">
                  <dt>Eligibility</dt>
                  <dd>{program.eligibility}</dd>
                </div>
              </dl>

              <div className="details-actions">
                <Button to="/contact" variant="primary">
                  Inquire About Program
                </Button>
                <Button to="/programs" variant="outline">
                  Back to Programs
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default ProgramDetails;
