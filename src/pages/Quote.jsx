import { FiSend, FiFileText, FiTarget, FiBriefcase } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Quote() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your quote request! Our sales team will analyze your requirements and get back to you shortly.');
  };

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Request a Quote</span>
          </div>
          <h1>Request a Quote</h1>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-cols-2" style={{ gap: '80px', alignItems: 'flex-start' }}>
            <div>
              <span className="section-tag">Custom Inquiry</span>
              <h2>Start Your Production Upgrade</h2>
              <p style={{ marginBottom: '32px' }}>
                Fill out the form below with your specific industrial requirements. Our expert sales engineering team will analyze your project and provide a detailed proposal within 2-3 business days.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ padding: '12px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', color: 'var(--primary)', height: 'fit-content' }}>
                    <FiTarget size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Precision Analysis</h4>
                    <p style={{ fontSize: '0.9rem', color: '#6b7c93' }}>We evaluate your batch sizes, cycle times, and quality objectives to recommend the right technology.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ padding: '12px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', color: 'var(--primary)', height: 'fit-content' }}>
                    <FiBriefcase size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Commercial Proposal</h4>
                    <p style={{ fontSize: '0.9rem', color: '#6b7c93' }}>Detailed cost-benefit analysis, installation timelines, and technical project scope definitions.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ padding: '12px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', color: 'var(--primary)', height: 'fit-content' }}>
                    <FiFileText size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Technical Support Plan</h4>
                    <p style={{ fontSize: '0.9rem', color: '#6b7c93' }}>Custom service and spare parts maintenance agreements tailored for your production schedules.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: '48px', boxShadow: 'var(--shadow-lg)', background: 'white' }}>
              <h3 style={{ marginBottom: '24px' }}>Requirement Details</h3>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Company & Contact Name *</label>
                  <input type="text" required placeholder="John from Precision Components Ltd" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Email Address *</label>
                    <input type="email" required placeholder="john@example.com" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Phone Number *</label>
                    <input type="tel" required placeholder="+91 00000 00000" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Equipment Interest *</label>
                  <select style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem', background: 'white' }}>
                    <option>Novatec — Ultrasonic Cleaning Systems</option>
                    <option>Huasheng — Vacuum Coating Plants</option>
                    <option>BMI — High-Pressure Gas Quench Furnaces</option>
                    <option>Other / Custom Project</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Monthly Production Volume Estimations</label>
                  <input type="text" placeholder="Approx. 10,000 units/mo" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Brief Requirement & Project Deadline *</label>
                  <textarea required placeholder="Outline your technical requirements and proposed timeline..." rows={4} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem', fontFamily: 'inherit' }}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                  Submit Quote Request <FiSend size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
