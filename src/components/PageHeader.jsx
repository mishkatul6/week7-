import { Link } from 'react-router-dom';

/**
 * Reusable inner-page banner with optional badge, subtitle, and breadcrumbs.
 */
function PageHeader({ title, subtitle, badge, breadcrumbs = [] }) {
  return (
    <section className="page-header">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label}>
                    {!isLast && crumb.to ? (
                      <Link to={crumb.to}>{crumb.label}</Link>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined}>
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && <span className="breadcrumb-sep" aria-hidden="true">/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {badge && <span className="page-badge">{badge}</span>}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
