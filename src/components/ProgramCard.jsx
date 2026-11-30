import Button from './Button';

/**
 * Reusable card displaying a program summary with image, category, duration, and View Details link.
 */
function ProgramCard({ program }) {
  return (
    <article className="card program-card">
      <div className="program-card-media">
        <img
          src={program.image}
          alt={program.title}
          className="program-card-img"
        />
        <span className="badge badge-accent program-card-badge">
          {program.category}
        </span>
      </div>

      <div className="program-card-body">
        <div className="program-meta">
          <span className="meta-pill">{program.duration}</span>
        </div>
        <h3 className="card-title">{program.title}</h3>
        <p className="card-text">{program.shortDescription}</p>

        <div className="card-footer">
          <Button to={`/programs/${program.id}`} variant="primary" size="sm">
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProgramCard;
