import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ProgramCard from '../components/ProgramCard';
import Button from '../components/Button';
import { programs, PROGRAM_CATEGORIES } from '../data/programs';

/**
 * Programs catalog page displaying YSSE learning and engagement tracks with category filtering.
 */
function Programs() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPrograms =
    selectedCategory === 'All'
      ? programs
      : programs.filter((program) => program.category === selectedCategory);

  return (
    <div className="programs-page">
      <PageHeader
        badge="Opportunities"
        title="YSSE Programs"
        subtitle="Explore our training, leadership, entrepreneurship, virtual internship, community engagement, and digital innovation tracks."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Programs' }]}
      />

      <section className="section">
        <div className="container">
          <div className="controls-bar">
            <div className="filter-pills" role="group" aria-label="Filter programs by category">
              {PROGRAM_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === category ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="results-summary">
            <p>
              Showing <strong>{filteredPrograms.length}</strong> of{' '}
              <strong>{programs.length}</strong> programs
            </p>
            {selectedCategory !== 'All' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCategory('All')}
              >
                Show All Categories
              </Button>
            )}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="card-grid card-grid-3">
              {filteredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No Programs Available</h3>
              <p>
                {programs.length === 0
                  ? 'No programs are currently listed in the portal.'
                  : `No programs were found under "${selectedCategory}".`}
              </p>
              {programs.length > 0 && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedCategory('All')}
                >
                  Reset Category Filter
                </Button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Programs;
