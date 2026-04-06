import { FiChevronRight, FiCpu, FiTool, FiZap, FiSettings, FiActivity, FiGlobe, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const industries = [
  { id: 'automotive', title: 'Automotive', icon: <FiSettings />, description: 'High-precision cleaning and vacuum coating for engine parts and decorative components.' },
  { id: 'aerospace', title: 'Aerospace', icon: <FiGlobe />, description: 'Critical heat treatment and specialized cleaning systems for flight-grade components.' },
  { id: 'medical', title: 'Medical Devices', icon: <FiActivity />, description: 'Ultra-pure cleaning and biocompatible coatings for surgical tools and implants.' },
  { id: 'electronics', title: 'Electronics', icon: <FiZap />, description: 'PVD coating and ultrasonic cleaning for semiconductor and PCB manufacturing.' },
  { id: 'precision-engineering', title: 'Precision Engineering', icon: <FiTool />, description: 'Versatile surface treatment solutions for high-tolerance mechanical parts.' },
  { id: 'research', title: 'R&D and Laboratory', icon: <FiCpu />, description: 'Flexible vacuum furnaces and coating systems for material science and prototyping.' }
];

export default function Industries() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Industries We Serve</span>
          </div>
          <h1>Industries We Serve</h1>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Versatile Solutions</span>
            <h2>Global Technology for Local Needs</h2>
            <p style={{ maxWidth: '800px', margin: '20px auto' }}>
              We provide essential manufacturing equipment to some of the most demanding industries in India, ensuring they meet global quality standards.
            </p>
          </div>

          <div className="grid-cols-3">
            {industries.map((ind, index) => (
              <div key={index} className="card" style={{ padding: '40px', background: 'white' }}>
                <div style={{ padding: '16px', background: 'rgba(10, 61, 107, 0.05)', borderRadius: '12px', display: 'inline-flex', marginBottom: '24px', color: 'var(--primary)' }}>
                  {ind.icon}
                </div>
                <h3 style={{ marginBottom: '16px' }}>{ind.title}</h3>
                <p style={{ fontSize: '0.95rem', marginBottom: '24px' }}>{ind.description}</p>
                <Link to="/contact" className="partner-link">Learn Industry Applications <FiChevronRight /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'center', gap: '80px' }}>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1590674899484-13da0d1b1f91?q=80&w=2670&auto=format&fit=crop" alt="Industries" className="rounded-shadow" />
            </div>
            <div>
              <h2>Custom Industry Requirements?</h2>
              <p style={{ marginBottom: '24px' }}>
                Every industry has its unique challenges. Our expert team works closely with you to understand your production environmental constraints and quality objectives.
              </p>
              <p style={{ marginBottom: '32px' }}>
                From high-vacuum processing for aerospace to multi-stage aqueous cleaning for automotive, we provide the specific technology you need to stay competitive.
              </p>
              <Link to="/quote" className="btn btn-primary">Tailor a Solution <FiArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
