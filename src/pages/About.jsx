import { 
  FiCheckCircle, 
  FiTarget, 
  FiAward, 
  FiUsers, 
  FiCpu, 
  FiShield, 
  FiArrowRight, 
  FiMessageCircle,
  FiZap
} from 'react-icons/fi';
import './About.css';

const visionMission = [
  {
    type: "Our Vision",
    icon: <FiTarget />,
    desc: "To be the most trusted and technically proficient partner for the Indian manufacturing industry, bridging the gap between global technological breakthroughs and local industrial excellence."
  },
  {
    type: "Our Mission",
    icon: <FiCpu />,
    desc: "To empower Indian OEMs with world-class surface finishing, vacuum coating, and heat treatment solutions, backed by unparalleled technical support and factory-trained engineering services."
  },
  {
    type: "Our Values",
    icon: <FiAward />,
    desc: "Integrity in partnerships, excellence in service, continuous technical innovation, and an unwavering commitment to the success of our Indian manufacturing clients."
  }
];

const team = [
  {
    name: "Suresh Hegde",
    role: "Managing Director",
    image: "/assets/images/team_leader_1.png",
    bio: "25+ years of experience in the industrial machinery sector, pioneer in bringing European manufacturing tech to India."
  },
  {
    name: "Meera Kulkarni",
    role: "Technical Operations Head",
    image: "/assets/images/team_leader_2.png",
    bio: "Expert in vacuum coating and surface treatment, trained in Italy and France for advanced PVD and ultrasonic systems."
  },
  {
    name: "Rahul Saxena",
    role: "Head of Service & Spares",
    image: "/assets/images/team_leader_3.png",
    bio: "Oversees the Pan-India service network and specialized spare parts logistics for all our international OEMs."
  }
];

const certifications = [
  { name: "ISO 9001:2015 Certified", icon: <FiShield /> },
  { name: "Certified Service Partners for NOVATEC", icon: <FiCheckCircle /> },
  { name: "Official Indian Representative for HUASHENG", icon: <FiCheckCircle /> },
  { name: "Official Channel Partner for FOURS BMI", icon: <FiCheckCircle /> },
  { name: "Skill India Training Partner", icon: <FiAward /> }
];

export default function About() {
  return (
    <div className="about-page">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>About Us</span>
          </div>
          <h1 className="animate-fade-in-up">About Greets Equipment</h1>
        </div>
      </div>

      {/* Company Overview Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="about-grid" style={{ alignItems: 'center' }}>
            <div className="about-content animate-fade-in-up">
              <span className="section-tag">Since 1999</span>
              <h2>Pioneering Industrial Growth Through Global Technology</h2>
              <p>
                Greets Equipment Pvt Ltd is India's leading dealership for high-performance industrial manufacturing solutions. We represent world-class OEMs from Italy, China, and France, bringing their state-of-the-art technological expertise directly to the Indian shop floor.
              </p>
              <p>
                We don't just sell machines; we provide comprehensive manufacturing ecosystems. From initial process consultation and facility planning to installation, commissioning, and long-term preventive maintenance, we are invested in our clients' operational success.
              </p>
              <div className="feature-grid grid-cols-2 mt-4" style={{ gap: '20px' }}>
                <div className="feature-item">
                  <FiZap className="feature-icon" />
                  <div>
                    <h4 style={{ margin: 0 }}>Efficiency First</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>Optimizing production cycles.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <FiUsers className="feature-icon" />
                  <div>
                    <h4 style={{ margin: 0 }}>Expert Support</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>Factory-trained engineers.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image animate-fade-in-up animate-delay-2">
              <img src="/assets/images/heat_treatment.png" alt="Industrial Facility" className="img-fluid rounded-shadow" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission Values Slider/Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Foundation</span>
            <h2>Our Vision, Mission & Values</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="vision-grid">
            {visionMission.map((item, idx) => (
              <div className="vision-card" key={idx}>
                <div className="vision-icon-wrap">
                  {item.icon}
                </div>
                <h3>{item.type}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section with Image Stack */}
      <section className="section">
        <div className="container">
          <div className="about-grid reverse">
            <div className="about-image animate-fade-in-up">
              <div className="image-stack">
                <img src="/assets/images/leadership_collage.png" alt="Leadership" className="img-fluid rounded-shadow main-img" />
                <div className="stat-card">
                  <span className="stat-number">50+</span>
                  <span className="stat-text">Team Experts</span>
                </div>
              </div>
            </div>
            <div className="about-content animate-fade-in-up">
              <span className="section-tag">Our Leadership</span>
              <h2>Guided by Industry Veterans</h2>
              <p>Our leadership team brings decades of cumulative experience across international markets and the Indian manufacturing landscape.</p>
              <p>We pride ourselves on a culture of technical excellence and integrity, ensuring that every solution we provide is backed by deep process knowledge and engineering foresight.</p>
              <ul className="feature-list" style={{ marginTop: '32px' }}>
                <li><FiCheckCircle className="feature-icon" /> Strategic partnerships with global CEOs</li>
                <li><FiCheckCircle className="feature-icon" /> Commitment to Skill India initiatives</li>
                <li><FiCheckCircle className="feature-icon" /> Sustainable manufacturing advocates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Detail Section */}
      <section className="section bg-white pt-0">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Key Personnel</span>
            <h2>Our Core Team</h2>
            <div className="section-divider"></div>
          </div>
          <div className="team-grid">
            {team.map((member, idx) => (
              <div className="team-card card" key={idx}>
                <div className="team-img-wrap">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  <span>{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Quality Assured</span>
            <h2>Certifications & Partner Status</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="certs-grid">
            {certifications.map((cert, idx) => (
              <div className="cert-item" key={idx}>
                <div className="cert-icon">{cert.icon}</div>
                <span>{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-white text-center">
        <div className="container">
          <h2 style={{ marginBottom: '24px' }}>Want to know more about our journey?</h2>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="/contact" className="btn btn-primary btn-lg">Get in Touch <FiArrowRight /></a>
            <a href="/quote" className="btn btn-outline btn-lg">Request Project Consultation</a>
          </div>
        </div>
      </section>
    </div>
  );
}
