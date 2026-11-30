import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import NoticeCard from '../components/NoticeCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { notices, NOTICE_CATEGORIES } from '../data/notices';

/**
 * Notices page featuring announcements, category filtering, search, and detail modal.
 */
function Notices() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNotice, setActiveNotice] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      selectedCategory === 'All' || notice.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      notice.title.toLowerCase().includes(normalizedQuery) ||
      notice.description.toLowerCase().includes(normalizedQuery) ||
      notice.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="notices-page">
      <PageHeader
        badge="Announcements"
        title="Notices &amp; Updates"
        subtitle="Stay up to date with YSSE internship cohorts, campus ambassador orientations, academy workshops, and community drives."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Notices' }]}
      />

      <section className="section">
        <div className="container">
          <div className="controls-bar">
            <div className="search-box">
              <label htmlFor="notice-search" className="sr-only">
                Search notices
              </label>
              <input
                id="notice-search"
                type="search"
                className="form-input"
                placeholder="Search notices by title or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filter-pills" role="group" aria-label="Filter notices by category">
              {NOTICE_CATEGORIES.map((category) => (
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
              Showing <strong>{filteredNotices.length}</strong> of{' '}
              <strong>{notices.length}</strong> notices
            </p>
            {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
              <Button variant="ghost" size="sm" onClick={handleResetFilters}>
                Clear Filters
              </Button>
            )}
          </div>

          {filteredNotices.length > 0 ? (
            <div className="card-grid card-grid-3">
              {filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  onReadMore={setActiveNotice}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No Notices Found</h3>
              <p>
                {notices.length === 0
                  ? 'There are currently no notices available.'
                  : 'No notices matched your current search or category filter.'}
              </p>
              {notices.length > 0 && (
                <Button variant="primary" size="sm" onClick={handleResetFilters}>
                  Show All Notices
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={Boolean(activeNotice)}
        onClose={() => setActiveNotice(null)}
        title={activeNotice?.title}
        badge={activeNotice?.category}
        subtitle={activeNotice ? `Published: ${activeNotice.date}` : ''}
      >
        <p>{activeNotice?.fullContent}</p>
      </Modal>
    </div>
  );
}

export default Notices;
