import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section with vertical tiles (Trident Style) */}
      <section className="hero-tiles">
        <div className="tile" style={{ backgroundImage: 'linear-gradient(rgba(10, 61, 107, 0.4), rgba(10, 61, 107, 0.9)), url("/assets/images/novatec.png")' }}>
          <div className="tile-content">
            <h2 className="tile-title">Surface Finishing Technology</h2>
            <p className="tile-desc">Advanced ultrasonic cleaning and surface treatment systems by NOVATEC S.r.l, Italy.</p>
            <Link to="/dealerships/novatec" className="btn btn-outline-white">Explore Novatec <FiArrowRight /></Link>
          </div>
        </div>
        
        <div className="tile" style={{ backgroundImage: 'linear-gradient(rgba(10, 61, 107, 0.4), rgba(10, 61, 107, 0.9)), url("/assets/images/huasheng.png")' }}>
          <div className="tile-content">
            <h2 className="tile-title">Vacuum Coating Solutions</h2>
            <p className="tile-desc">Premier PVD, PECVD, and DLC coding equipment by Guangdong Huasheng, China.</p>
            <Link to="/dealerships/huasheng" className="btn btn-outline-white">Explore Huasheng <FiArrowRight /></Link>
          </div>
        </div>

        <div className="tile" style={{ backgroundImage: 'linear-gradient(rgba(10, 61, 107, 0.4), rgba(10, 61, 107, 0.9)), url("/assets/images/bmi.png")' }}>
          <div className="tile-content">
            <h2 className="tile-title">Industrial Vacuum Furnaces</h2>
            <p className="tile-desc">Heat treatment and thermochemical process systems by Fours Industriels B.M.I., France.</p>
            <Link to="/dealerships/bmi" className="btn btn-outline-white">Explore B.M.I. <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* About Section (Magal Corporate Style) */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content animate-fade-in-up">
              <span className="section-tag">Welcome to Greets Equipment</span>
              <h2>Global Excellence in Industrial Machinery</h2>
              <p>
                Greets Equipment Pvt Ltd is India's premier dealership network for world-class industrial manufacturing solutions. We bridge the gap between global technological leaders and the Indian manufacturing sector.
              </p>
              <ul className="feature-list">
                <li><FiCheckCircle className="feature-icon" /> Exclusive partnerships with top international OEMs</li>
                <li><FiCheckCircle className="feature-icon" /> Comprehensive installation and maintenance support</li>
                <li><FiCheckCircle className="feature-icon" /> Pan-India service and spare parts network</li>
                <li><FiCheckCircle className="feature-icon" /> Customized industry-specific solutions</li>
              </ul>
              <div className="about-actions">
                <Link to="/about" className="btn btn-primary">Read Our Story <FiArrowRight /></Link>
                <Link to="/contact" className="btn btn-outline">Contact Sales</Link>
              </div>
            </div>
            <div className="about-image animate-fade-in-up animate-delay-2">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2670&auto=format&fit=crop" alt="Industrial Facility" className="img-fluid rounded-shadow" />
            </div>
          </div>
        </div>
      </section>

      {/* Partners/Dealerships Logo Carousel Area */}
      <section className="section partners-section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Partners</span>
            <h2>International Dealerships</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="partners-grid grid-cols-3">
            {/* Novatec */}
            <div className="partner-card card">
              <div className="partner-logo-wrap">
                <h3 className="text-primary" style={{margin:0}}>NOVATEC S.r.l</h3>
                <span className="badge badge-primary mt-2">Italy</span>
              </div>
              <div className="partner-info">
                <p>Specializes in the design, production, installation, and maintenance of industrial ultrasonic cleaning and surface treatment systems.</p>
                <Link to="/dealerships/novatec" className="partner-link">View Products <FiArrowRight /></Link>
              </div>
            </div>

            {/* Huasheng */}
            <div className="partner-card card">
              <div className="partner-logo-wrap">
                <h3 className="text-primary" style={{margin:0}}>Guangdong Huasheng</h3>
                <span className="badge badge-primary mt-2">China</span>
              </div>
              <div className="partner-info">
                <p>Premier manufacturer specialized in vacuum coating equipment (PVD, PECVD, DLC) and advanced surface treatment technology.</p>
                <Link to="/dealerships/huasheng" className="partner-link">View Products <FiArrowRight /></Link>
              </div>
            </div>

            {/* B.M.I */}
            <div className="partner-card card">
              <div className="partner-logo-wrap">
                <h3 className="text-primary" style={{margin:0}}>Fours Industriels B.M.I.</h3>
                <span className="badge badge-primary mt-2">France</span>
              </div>
              <div className="partner-info">
                <p>Premier designer and manufacturer of industrial vacuum furnaces specializing in heat treatment and thermochemical processes.</p>
                <Link to="/dealerships/bmi" className="partner-link">View Products <FiArrowRight /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-content">
              <h2>Ready to upgrade your industrial capabilities?</h2>
              <p>Contact our experts today to find the perfect machinery for your specific application requirements.</p>
            </div>
            <div className="cta-actions">
              <Link to="/quote" className="btn btn-accent btn-lg">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
