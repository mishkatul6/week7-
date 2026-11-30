import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import aboutPhoto from '../assets/images/ysse-about.jpg';

const WORK_AREAS = [
  {
    id: 'academy',
    title: 'YSSE Academy & Skill Development',
    description:
      'Democratizing quality professional training through mentorship and practical courses in leadership, project management, and social venture creation.',
  },
  {
    id: 'entrepreneurship',
    title: 'Social Entrepreneurship & YSSE Shop',
    description:
      'Supporting 300+ entrepreneurs and connecting local artisans and youth-led micro-enterprises to national and global markets with fair wages.',
  },
  {
    id: 'career',
    title: 'Virtual Internships & Youth Ambassadors',
    description:
      'Providing global remote internships and campus ambassador networks where young people build real-world experience and lead local awareness.',
  },
  {
    id: 'charity',
    title: 'Charity Hub & Community Support',
    description:
      'Delivering grassroots humanitarian aid, Ekmutho Ahar meal support, educational assistance, and healthcare outreach for underserved communities.',
  },
];

const IMPACT_STATS = [
  {
    id: 'beneficiaries',
    value: '2M+',
    label: 'Beneficiaries Reached',
    note: 'Across education, relief, and empowerment initiatives',
  },
  {
    id: 'entrepreneurs',
    value: '300+',
    label: 'Entrepreneurs Supported',
    note: 'Empowered through training, funding, and market access',
  },
  {
    id: 'countries',
    value: '36+',
    label: 'Countries Reached',
    note: 'Global youth network and virtual collaboration',
  },
  {
    id: 'founded',
    value: '2015',
    label: 'Year Established',
    note: 'Youth-led non-profit driving social innovation',
  },
];

/**
 * About page introducing YSSE's purpose, mission & vision, core wings, and global impact.
 */
function About() {
  return (
    <div className="about-page">
      <PageHeader
        badge="About YSSE"
        title="Stage of Innovation for Social Change"
        subtitle="Learn about the Youth School for Social Entrepreneurs, our mission since 2015, and the global youth ecosystem powering community impact."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* 1. Introduction */}
      <section className="section">
        <div className="container split-grid">
          <div className="split-content">
            <span className="section-eyebrow">Introduction</span>
            <h2 className="section-title">Who We Are</h2>
            <p className="section-text">
              Youth School for Social Entrepreneurs (YSSE) is a youth-led,
              non-profit global platform founded in 2015 to combat extreme
              poverty, reduce youth unemployment, and champion sustainable
              community development.
            </p>
            <p className="section-text">
              By uniting practical entrepreneurship education, global virtual
              internships, campus leadership networks, and humanitarian outreach,
              YSSE equips young people to transform ideas into lasting social
              impact.
            </p>
          </div>
          <div className="split-visual">
            <img
              src={aboutPhoto}
              alt="YSSE team members smiling together"
              className="split-image"
            />
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">Purpose &amp; Direction</span>
            <h2 className="section-title">Mission &amp; Vision</h2>
          </div>

          <div className="card-grid card-grid-2">
            <article className="card highlight-card">
              <span className="badge badge-primary">Our Mission</span>
              <h3 className="card-title">Empower Youth Through Social Enterprise</h3>
              <p className="card-text">
                To eradicate extreme poverty and solve youth unemployment by
                equipping young people with accessible skill development,
                mentorship, and social entrepreneurship pathways that uplift
                communities.
              </p>
            </article>

            <article className="card highlight-card">
              <span className="badge badge-accent">Our Vision</span>
              <h3 className="card-title">Inclusive &amp; Sustainable Communities</h3>
              <p className="card-text">
                To cultivate a global generation of ethical, innovative young
                leaders who build equitable opportunities and drive sustainable
                social and economic transformation worldwide.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">Core Wings &amp; Activities</span>
            <h2 className="section-title">What We Do</h2>
            <p className="section-subtitle">
              Key pillars connecting education, entrepreneurship, career
              readiness, and humanitarian service.
            </p>
          </div>

          <div className="card-grid card-grid-2">
            {WORK_AREAS.map((area, index) => (
              <article key={area.id} className="card work-card">
                <div className="work-index">0{index + 1}</div>
                <h3 className="card-title">{area.title}</h3>
                <p className="card-text">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Impact / Achievements */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">Global Footprint</span>
            <h2 className="section-title">Our Impact &amp; Achievements</h2>
            <p className="section-subtitle">
              Measurable reach driven by youth volunteers, mentors, social
              entrepreneurs, and community partners.
            </p>
          </div>

          <div className="stats-grid">
            {IMPACT_STATS.map((item) => (
              <article key={item.id} className="stat-card">
                <div className="stat-value">{item.value}</div>
                <h3 className="stat-label">{item.label}</h3>
                <p className="stat-note">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Get Involved */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-content">
              <h2 className="cta-title">Get Involved with YSSE</h2>
              <p className="cta-text">
                Explore our active programs and internships or reach out to
                collaborate with our global community.
              </p>
            </div>
            <div className="cta-actions">
              <Button to="/programs" variant="accent" size="lg">
                Explore Programs
              </Button>
              <Button to="/contact" variant="light" size="lg">
                Contact YSSE
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
