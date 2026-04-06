import { FiCheckCircle, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Novatec() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/dealerships">Dealerships</Link> / <span>NOVATEC S.r.l</span>
          </div>
          <h1 className="animate-fade-in-up">NOVATEC S.r.l — Italy</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'flex-start' }}>
            <div className="brand-content">
              <span className="section-tag">Surface Finishing Technology</span>
              <h2>Advanced Ultrasonic Cleaning & Surface Treatment</h2>
              <p>
                Founded and headquartered in Italy, NOVATEC S.r.l is a global leader specializing in the design, production, installation, and maintenance of industrial ultrasonic cleaning and surface treatment systems.
              </p>
              <p>
                With decades of expertise, Novatec offers high-performance cleaning solutions tailored to specific industrial requirements, ensuring superior results for components in automotive, aerospace, medical, and precision engineering sectors.
              </p>
              
              <h4 style={{ marginTop: '32px', marginBottom: '16px' }}>Key Specializations:</h4>
              <ul className="feature-list">
                <li><FiCheckCircle className="feature-icon" /> Industrial Ultrasonic Cleaning Systems</li>
                <li><FiCheckCircle className="feature-icon" /> Solvent-based cleaning machines</li>
                <li><FiCheckCircle className="feature-icon" /> Multi-stage aqueous cleaning lines</li>
                <li><FiCheckCircle className="feature-icon" /> Automated surface treatment processes</li>
              </ul>

              <div className="about-actions" style={{ marginTop: '40px' }}>
                <Link to="/quote" className="btn btn-primary">Enquire about Novatec <FiChevronRight /></Link>
              </div>
            </div>
            <div className="brand-image">
              <img src="/assets/images/novatec.png" alt="Novatec Facility" className="rounded-shadow" style={{ width: '100%', marginBottom: '24px' }} />
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ marginBottom: '12px' }}>Why choose Novatec?</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  European quality combined with innovative R&D. Novatec systems are known for their reliability, energy efficiency, and high precision in removing contaminants from complex geometries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>Product Categories</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid-cols-3">
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Ultrasonic Cleaners</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Standard and customized ultrasonic tanks for batch cleaning of industrial components.</p>
              <Link to="/products/category/ultrasonic-cleaning" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Surface Treatment</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Advanced chemical treatment and phosphating lines for surface preparation.</p>
              <Link to="/products/category/surface-treatment" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Automated Lines</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Fully automated turnkey cleaning systems integrated with robotics for high volume production.</p>
              <Link to="/products/category/all" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
