import { FiCheckCircle, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function BMI() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/dealerships">Dealerships</Link> / <span>BMI Vacuum Furnaces</span>
          </div>
          <h1 className="animate-fade-in-up">Fours Industriels B.M.I. — France</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'flex-start' }}>
            <div className="brand-content">
              <span className="section-tag">High-End Industrial Furnaces</span>
              <h2>Premier Industrial Vacuum Furnaces & Heat Treatment</h2>
              <p>
                Fours Industriels B.M.I. is a premier designer and manufacturer of industrial vacuum furnaces specializing in heat treatment and thermochemical processes. 
              </p>
              <p>
                Based in France, BMI has more than 50 years of experience in providing high-tech solutions for tempering, annealing, brazing, and sintering for industries requiring the highest level of metallurgical control.
              </p>
              
              <h4 style={{ marginTop: '32px', marginBottom: '16px' }}>Key Specializations:</h4>
              <ul className="feature-list">
                <li><FiCheckCircle className="feature-icon" /> Vacuum Furnaces for Heat Treatment</li>
                <li><FiCheckCircle className="feature-icon" /> Low Pressure Nitriding and Carburizing</li>
                <li><FiCheckCircle className="feature-icon" /> High-Pressure Gas Quench (HPGQ)</li>
                <li><FiCheckCircle className="feature-icon" /> Vacuum Brazing and Sintering systems</li>
              </ul>

              <div className="about-actions" style={{ marginTop: '40px' }}>
                <Link to="/quote" className="btn btn-primary">Enquire about BMI <FiChevronRight /></Link>
              </div>
            </div>
            <div className="brand-image">
              <img src="/assets/images/bmi.png" alt="BMI Furnace technology" className="rounded-shadow" style={{ width: '100%', marginBottom: '24px' }} />
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ marginBottom: '12px' }}>Why choose BMI?</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  European leadership in thermochemical processes. BMI furnaces are built for performance, safety, and energy efficiency, offering the most advanced cooling and heating control systems.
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
              <h4 style={{ marginBottom: '16px' }}>Vacuum Furnaces</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Horizontal and vertical vacuum furnaces for hardening, tempering, and annealing.</p>
              <Link to="/products/category/vacuum-furnaces" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Thermochemical Line</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Innovative solutions for vacuum nitriding, carburizing, and plasma treatment.</p>
              <Link to="/products/category/heat-treatment" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
            <div className="card" style={{ padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Custom Systems</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Turnkey installations tailored to specific high-precision aerospace and medical brazing.</p>
              <Link to="/products/category/all" className="partner-link">View Details <FiChevronRight /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
