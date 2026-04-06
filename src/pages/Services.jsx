import { FiCheckCircle, FiChevronRight, FiTool, FiSettings, FiActivity, FiGlobe, FiShield, FiBriefcase } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const services = [
  { id: 'installation', title: 'Installation & Commissioning', icon: <FiBriefcase />, description: 'Expert technical setup and site-ready deployment of all industrial equipment for error-free startup.' },
  { id: 'training', title: 'Operator Training', icon: <FiActivity />, description: 'Comprehensive hands-on training for your operators to ensure safe and efficient machine handling.' },
  { id: 'preventive', title: 'Preventive Maintenance', icon: <FiShield />, description: 'Scheduled maintenance programs to maximize machine uptime and extend equipment lifespan.' },
  { id: 'repairs', title: 'Repairs & Overhauling', icon: <FiTool />, description: 'Advanced diagnostics and precision repair services for all equipment under our dealerships.' },
  { id: 'spare-parts', title: 'Spare Parts Management', icon: <FiSettings />, description: 'Ex-stock availability and fast shipping for genuine global manufacturer spare parts.' },
  { id: 'tech-consult', title: 'Technical Consulting', icon: <FiGlobe />, description: 'Strategic advice on process optimization and equipment selection for your production lines.' }
];

export default function Services() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Our Services</span>
          </div>
          <h1>Technical Support & Services</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Expert Assistance</span>
            <h2>Lifecycle Support for Your Industry</h2>
            <p style={{ maxWidth: '800px', margin: '20px auto' }}>
              We provide comprehensive after-sales support and technical consultation for all brands under our dealerships across India.
            </p>
          </div>

          <div className="grid-cols-2" style={{ gap: '48px' }}>
            {services.map((svc, index) => (
              <div key={index} className="card" style={{ display: 'flex', gap: '24px', padding: '32px' }}>
                <div style={{ padding: '16px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', height: 'fit-content', color: 'var(--primary)' }}>
                  {svc.icon}
                </div>
                <div>
                  <h3 style={{ marginBottom: '12px', fontSize: '1.4rem' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.95rem', marginBottom: '20px' }}>{svc.description}</p>
                  <Link to="/contact" className="partner-link">Service Inquiry <FiChevronRight /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="card" style={{ padding: '60px', background: 'white' }}>
            <div className="grid-cols-2" style={{ alignItems: 'center', gap: '80px' }}>
              <div>
                <h2>Need Immediate Assistance?</h2>
                <p style={{ marginBottom: '32px' }}>
                  Our service engineers are available pan-India to provide prompt technical support and resolve any operational issues.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FiCheckCircle color="var(--accent)" /> <span>24/7 Technical Support over Phone</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FiCheckCircle color="var(--accent)" /> <span>On-site response within 24-48 hours</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FiCheckCircle color="var(--accent)" /> <span>Genuine OEM spare parts with warranty</span>
                  </div>
                </div>
                <Link to="/contact" className="btn btn-primary">Contact Support Team</Link>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2670&auto=format&fit=crop" alt="Services" className="rounded-shadow" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
