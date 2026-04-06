import { FiCheckCircle, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Huasheng() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/dealerships">Dealerships</Link> / <span>Guangdong Huasheng</span>
          </div>
          <h1 className="animate-fade-in-up">Guangdong Huasheng — China</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'flex-start' }}>
            <div className="brand-content">
              <span className="section-tag">Nanotechnology & Coating</span>
              <h2>Vacuum Coating Equipment & Technology</h2>
              <p>
                Guangdong Huasheng Nanotechnology Co., Ltd is a premier manufacturer specialized in vacuum coating equipment (PVD, PECVD, DLC) and advanced surface treatment technology.
              </p>
              <p>
                Headquartered in China, Huasheng is at the forefront of providing sustainable and cost-effective vacuum coating solutions for the tool, decorative, and functional coating industries.
              </p>
              
              <h4 style={{ marginTop: '32px', marginBottom: '16px' }}>Key Specializations:</h4>
              <ul className="feature-list">
                <li><FiCheckCircle className="feature-icon" /> PVD (Physical Vapor Deposition) Systems</li>
                <li><FiCheckCircle className="feature-icon" /> PECVD (Plasma Enhanced Chemical Vapor Deposition) </li>
                <li><FiCheckCircle className="feature-icon" /> DLC (Diamond-Like Carbon) coating equipment</li>
                <li><FiCheckCircle className="feature-icon" /> Precision optical coating machines</li>
              </ul>

              <div className="about-actions" style={{ marginTop: '40px' }}>
                <Link to="/quote" className="btn btn-primary">Enquire about Huasheng <FiChevronRight /></Link>
              </div>
            </div>
            <div className="brand-image">
              <img src="/assets/images/huasheng.png" alt="Huasheng Technology" className="rounded-shadow" style={{ width: '100%', marginBottom: '24px' }} />
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ marginBottom: '12px' }}>Why choose Huasheng?</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  Innovative nanotechnology solutions from China's leading manufacturer. Huasheng offers exceptional performance with advanced R&D and high-volume production capabilities.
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
              <h4 style={{ marginBottom: '16px' }}>PVD Coating</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Multi-arc ion and magnetron sputtering PVD coaters for tools and decorative parts.</p>
              <Link to="/products/category/vacuum-coating" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>DLC Technology</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Diamond-like carbon coating machines for high-wear resistance and low friction applications.</p>
              <Link to="/products/category/vacuum-coating" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Optics Coating</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Precision multilayer optical coating equipment for lens, filters, and electronics.</p>
              <Link to="/products/category/vacuum-coating" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
