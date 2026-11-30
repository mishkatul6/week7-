import { useState } from 'react';
import Button from '../components/Button';
import ProgramCard from '../components/ProgramCard';
import NoticeCard from '../components/NoticeCard';
import Modal from '../components/Modal';
import { programs } from '../data/programs';
import { notices } from '../data/notices';
import heroPhoto from '../assets/images/ysse-hero.jpg';
import aboutPhoto from '../assets/images/ysse-about.jpg';

/**
 * Home page presenting the YSSE overview, featured programs, latest notices, and CTAs.
 */
function Home() {
  const [selectedNotice, setSelectedNotice] = useState(null);

  const featuredPrograms = programs.slice(0, 3);
  const latestNotices = notices.slice(0, 3);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">Stage of Innovation &bull; Est. 2015</span>
            <h1 className="hero-title">
              Empowering Youth to Build Social Impact &amp; Leadership
            </h1>
            <p className="hero-description">
              Youth School for Social Entrepreneurs (YSSE) is a youth-led global
              platform advancing social entrepreneurship, skill development,
              and community transformation across more than 36 countries.
            </p>
            <div className="hero-actions">
              <Button to="/programs" variant="primary" size="lg">
                Explore Programs
              </Button>
              <Button to="/about" variant="outline" size="lg">
                About YSSE
              </Button>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroPhoto}
              alt="YSSE members wearing green YSSE team polos at an interactive gathering"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* 2. About YSSE Preview */}
      <section className="section section-muted">
        <div className="container split-grid">
          <div className="split-visual">
            <img
              src={aboutPhoto}
              alt="YSSE leadership and volunteers collaborating"
              className="split-image"
            />
          </div>
          <div className="split-content">
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title">Empowering Youth With Purpose</h2>
            <p className="section-text">
              Founded in 2015, YSSE works to eradicate extreme poverty, address
              youth unemployment, and foster sustainable community development by
              nurturing socially conscious young entrepreneurs.
            </p>
            <p className="section-text">
              Through YSSE Academy, Virtual Internships, Youth Ambassadors,
              Charity Hub, and YSSE Shop, young people gain practical mentorship
              and create measurable impact.
            </p>
            <Button to="/about" variant="secondary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Featured Programs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Flagship Initiatives</span>
              <h2 className="section-title">Featured Programs</h2>
              <p className="section-subtitle">
                Discover opportunities across entrepreneurship, leadership,
                career readiness, and technology.
              </p>
            </div>
            <Button to="/programs" variant="outline">
              Explore All Programs
            </Button>
          </div>

          {featuredPrograms.length > 0 ? (
            <div className="card-grid card-grid-3">
              {featuredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No featured programs are currently available.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Latest Notices */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Latest Updates</span>
              <h2 className="section-title">Latest Notices</h2>
              <p className="section-subtitle">
                Stay informed on cohort openings, workshops, events, and
                community initiatives.
              </p>
            </div>
            <Button to="/notices" variant="outline">
              View All Notices
            </Button>
          </div>

          {latestNotices.length > 0 ? (
            <div className="card-grid card-grid-3">
              {latestNotices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  onReadMore={setSelectedNotice}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No recent notices are available at this moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. Call-to-Action Section */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Join the Stage of Innovation?</h2>
              <p className="cta-text">
                Explore our programs to find the right cohort for your journey,
                or reach out directly with partnership and membership inquiries.
              </p>
            </div>
            <div className="cta-actions">
              <Button to="/contact" variant="accent" size="lg">
                Contact Us
              </Button>
              <Button to="/programs" variant="light" size="lg">
                Browse Programs
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedNotice)}
        onClose={() => setSelectedNotice(null)}
        title={selectedNotice?.title}
        badge={selectedNotice?.category}
        subtitle={selectedNotice ? `Published: ${selectedNotice.date}` : ''}
      >
        <p>{selectedNotice?.fullContent}</p>
      </Modal>
    </div>
  );
}

export default Home;
