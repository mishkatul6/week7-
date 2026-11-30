import Button from '../components/Button';

/**
 * Custom 404 Not Found page for unmatched routes.
 */
function NotFound() {
  return (
    <section className="section not-found-section">
      <div className="container">
        <div className="not-found-card">
          <span className="not-found-code">404</span>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-text">
            The route you visited does not exist in the YSSE Main Portal. Check
            the URL or return to one of the main portal sections below.
          </p>
          <div className="not-found-actions">
            <Button to="/" variant="primary" size="lg">
              Back to Home
            </Button>
            <Button to="/programs" variant="outline" size="lg">
              Explore Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
