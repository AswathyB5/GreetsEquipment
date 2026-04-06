import { FiTool, FiPhone, FiMail, FiFileText, FiChevronRight, FiClock } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'tech-manuals', title: 'Technical Manuals', icon: <FiFileText />, description: 'Download the latest user manuals and technical datasheets for all our brands.' },
  { id: 'troubleshooting', title: 'Troubleshooting Guide', icon: <FiTool />, description: 'Quick solutions for common operational issues and machine maintenance.' },
  { id: 'remote-assist', title: 'Remote Assistance', icon: <FiClock />, description: 'Request technical support via video call or remote software connection.' }
];

export default function Support() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Support Center</span>
          </div>
          <h1>Technical Support Center</h1>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Here to Help</span>
            <h2>Get the Most Out of Your Equipment</h2>
            <p style={{ maxWidth: '800px', margin: '20px auto' }}>
              We are committed to providing the highest quality support to ensure your machines operate at peak performance.
            </p>
          </div>

          <div className="grid-cols-3">
            {categories.map((cat, index) => (
              <div key={index} className="card" style={{ padding: '40px', background: 'white' }}>
                <div style={{ padding: '16px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', display: 'inline-flex', marginBottom: '24px', color: 'var(--primary)' }}>
                  {cat.icon}
                </div>
                <h3 style={{ marginBottom: '16px' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.95rem', marginBottom: '24px' }}>{cat.description}</p>
                <Link to="/contact" className="partner-link">Access Information <FiChevronRight /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: '60px', background: 'var(--primary)', color: 'white' }}>
            <div className="grid-cols-2" style={{ alignItems: 'center', gap: '80px' }}>
              <div>
                <h2 style={{ color: 'white' }}>Emergency Technical Assistance?</h2>
                <p style={{ marginBottom: '32px', color: 'rgba(255,255,255,0.8)' }}>
                  Our specialized service team is ready to respond to urgent breakdown calls and technical emergencies anywhere in India.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
                      <FiPhone size={24} />
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '4px', color: 'white' }}>Crisis Support Line</h4>
                      <p style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--accent)' }}>+91 98765 01234</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
                      <FiMail size={24} />
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '4px', color: 'white' }}>Direct Email</h4>
                      <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'rgba(255,255,255,0.9)' }}>support@greetsequipment.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img src="/assets/images/support.png" alt="Support" className="rounded-shadow" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Looking for FAQs?</h2>
          <p style={{ margin: '16px 0 24px' }}>Check out our frequently asked questions for quick answers to common support inquiries.</p>
          <Link to="/faq" className="btn btn-outline">Visit FAQ Page <FiChevronRight /></Link>
        </div>
      </section>
    </div>
  );
}
