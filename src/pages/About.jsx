import { FiCheckCircle } from 'react-icons/fi';

export default function About() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>About Us</span>
          </div>
          <h1 className="animate-fade-in-up">About Greets Equipment</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'center' }}>
            <div className="about-content">
              <span className="section-tag">Our History</span>
              <h2>Pioneering Industrial Excellence in India</h2>
              <p>
                Greets Equipment Pvt Ltd was established with a singular vision: to bring the world's most advanced manufacturing technology to the Indian industrial sector. We serve as the vital bridge connecting global technological leaders with local manufacturing excellence.
              </p>
              <p>
                Through strategic partnerships and exclusive dealerships, we provide comprehensive solutions encompassing surface finishing, vacuum coating, and advanced heat treatment processes.
              </p>
              <ul className="feature-list" style={{ marginTop: '24px' }}>
                <li><FiCheckCircle className="feature-icon" /> Established relationships with tier-1 global manufacturers</li>
                <li><FiCheckCircle className="feature-icon" /> Factory-trained engineering and support staff</li>
                <li><FiCheckCircle className="feature-icon" /> Turnkey installation and commissioning services</li>
              </ul>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2670&auto=format&fit=crop" alt="Industrial Excellence" className="card" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
