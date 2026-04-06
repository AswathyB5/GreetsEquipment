import { FiBriefcase, FiMapPin, FiClock, FiChevronRight, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const jobs = [
  { id: 1, title: 'Senior Service Engineer', department: 'Technical Support', location: 'Mumbai, India', type: 'Full-time' },
  { id: 2, title: 'Sales Manager - Vacuum Coating', department: 'Sales', location: 'Bengaluru, India', type: 'Full-time' },
  { id: 3, title: 'Industrial Automation Specialist', department: 'R&D', location: 'Mumbai, India', type: 'Full-time' }
];

export default function Careers() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Careers</span>
          </div>
          <h1>Join Our Team</h1>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'center', gap: '80px' }}>
            <div className="about-content">
              <span className="section-tag">Grow With Us</span>
              <h2>Shape the Future of Industrial Excellence</h2>
              <p style={{ marginBottom: '24px' }}>
                At Greets Equipment, we foster a culture of innovation, technical precision, and customer-first values. We are looking for passionate professionals who want to work with top-tier global industrial technologies.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <FiCheckCircle color="var(--accent)" /> <span>Exciting exposure to international manufacturing standards</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <FiCheckCircle color="var(--accent)" /> <span>Continuous training from global OEMs</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <FiCheckCircle color="var(--accent)" /> <span>Dynamic work environment in Mumbai & across India</span>
                </div>
              </div>
              <p>Explore our current open positions below or send your CV to <strong>careers@greetsequipment.com</strong></p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2670&auto=format&fit=crop" alt="Careers" className="rounded-shadow" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Current Openings</h2>
            <div className="section-divider"></div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {jobs.map(job => (
              <div key={job.id} className="card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{job.title}</h3>
                  <div style={{ display: 'flex', gap: '24px', color: '#6b7c93', fontSize: '0.9rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiBriefcase /> {job.department}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiMapPin /> {job.location}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiClock /> {job.type}</span>
                  </div>
                </div>
                <button className="btn btn-outline">Apply Now <FiChevronRight /></button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
