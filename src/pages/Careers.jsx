import { useState } from 'react';
import { FiBriefcase, FiMapPin, FiClock, FiChevronRight, FiCheckCircle, FiX, FiSend, FiPaperclip } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import './Careers.css';

const jobs = [
  { 
    id: 1, 
    title: 'Senior Service Engineer', 
    department: 'Technical Support', 
    location: 'Mumbai, India', 
    type: 'Full-time',
    description: 'Lead the installation and maintenance of high-precision industrial systems from our European partners.'
  },
  { 
    id: 2, 
    title: 'Sales Manager - Vacuum Coating', 
    department: 'Sales', 
    location: 'Bengaluru, India', 
    type: 'Full-time',
    description: 'Drive business growth for our Huasheng vacuum coating solutions across the South India market.'
  },
  { 
    id: 3, 
    title: 'Industrial Automation Specialist', 
    department: 'R&D', 
    location: 'Mumbai, India', 
    type: 'Full-time',
    description: 'Design and implement advanced automation protocols for our client manufacturing facilities.'
  }
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const closeForm = () => {
    setSelectedJob(null);
    setIsSubmitted(false);
  };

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
                <div style={{ flex: '1', minWidth: '300px' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{job.title}</h3>
                  <p style={{ color: '#4b5563', marginBottom: '16px', maxWidth: '650px', fontSize: '0.95rem' }}>{job.description}</p>
                  <div style={{ display: 'flex', gap: '24px', color: '#6b7c93', fontSize: '0.9rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiBriefcase /> {job.department}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiMapPin /> {job.location}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiClock /> {job.type}</span>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => setSelectedJob(job)}>Apply Now <FiChevronRight /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {selectedJob && (
        <div className="modal-overlay" onClick={closeForm}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeForm}><FiX /></button>
            <div className="modal-header">
              <h2>Apply for {selectedJob.title}</h2>
              <p>{selectedJob.department} | {selectedJob.location}</p>
            </div>
            {!isSubmitted ? (
              <form className="apply-form" onSubmit={handleApply}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" required />
                  </div>
                  <div>
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Resume / CV</label>
                  <div className="file-upload">
                    <input type="file" id="resume" accept=".pdf,.doc,.docx" required hidden />
                    <label htmlFor="resume" className="file-label">
                      <FiPaperclip /> <span>Choose PDF or Word file</span>
                    </label>
                  </div>
                </div>
                <div className="form-group">
                  <label>Why do you want to join Greets Equipment?</label>
                  <textarea rows="3" placeholder="Briefly describe your motivation..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Submit Application <FiSend />
                </button>
              </form>
            ) : (
              <div className="success-message text-center">
                <FiCheckCircle size={60} color="var(--accent)" style={{ marginBottom: '20px', margin: '0 auto' }} />
                <h3 style={{ marginTop: '16px' }}>Application Sent!</h3>
                <p>Thank you for your interest. Our HR team will review your profile and get back to you soon.</p>
                <button className="btn btn-primary mt-3" onClick={closeForm}>Close Window</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
