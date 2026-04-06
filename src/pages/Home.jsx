import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiCheckCircle,
  FiSettings,
  FiShield,
  FiSearch,
  FiTool,
  FiUser,
  FiStar,
  FiMessageSquare,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
  FiPlus,
  FiMinus,
  FiArrowUpRight
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import './Home.css'

const services = [
  {
    icon: <FiSettings />,
    title: "Expert Installation",
    desc: "Precision set-up of advanced industrial machinery by European-trained engineers."
  },
  {
    icon: <FiTool />,
    title: "Preventive Maintenance",
    desc: "Regular health checks and servicing to ensure maximum uptime and equipment longevity."
  },
  {
    icon: <FiSearch />,
    title: "Process Consultation",
    desc: "Expert guidance to optimize your manufacturing workflows for higher efficiency."
  },
  {
    icon: <FiShield />,
    title: "Original Spare Parts",
    desc: "Direct access to manufacturer-genuine parts for Novatec, Huasheng, and BMI."
  }
]

const products = [
  {
    name: "Ultrasonic Cleaning Line",
    brand: "Novatec S.r.l",
    image: "/assets/images/novatec.png",
    desc: "Automated modular systems for high-precision aqueous cleaning applications."
  },
  {
    name: "Multi-Arc PVD System",
    brand: "Guangdong Huasheng",
    image: "/assets/images/huasheng.png",
    desc: "State-of-the-art vacuum coating for decorative and functional hard coatings."
  },
  {
    name: "V5-Series Vacuum Furnace",
    brand: "Fours Industriels B.M.I.",
    image: "/assets/images/bmi.png",
    desc: "High-performance vacuum furnace for quenching and tempering cycles."
  }
]

const faqs = [
  {
    question: "Do you provide installation and commissioning services?",
    answer: "Yes, our team of factory-trained engineers provides full installation, commissioning, and operator training for all the machinery we represent in India."
  },
  {
    question: "Which brands do you represent exclusively?",
    answer: "We are the official Indian partners for NOVATEC S.r.l (Italy) for surface finishing, Guangdong Huasheng (China) for vacuum coating, and Fours Industriels B.M.I. (France) for vacuum furnaces."
  },
  {
    question: "Do you maintain a local stock of spare parts?",
    answer: "Absolutely. We maintain a comprehensive inventory of critical spare parts in our Indian warehouses to ensure high uptime for our clients across the subcontinent."
  },
  {
    question: "What is your typical post-sale service policy?",
    answer: "We offer both preventive maintenance contracts and on-call emergency support. Our engineers are equipped to provide remote troubleshooting as well as on-site repairs."
  }
]

const testimonials = [
  {
    name: "Arjun Mehta",
    company: "Aerotech Components",
    image: "/assets/images/testimonial_1.png",
    text: "Greets Equipment provided exceptional support during the installation of our Novatec line. Their technical expertise is unmatched.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    company: "Precision Tools India",
    image: "/assets/images/testimonial_2.png",
    text: "The vacuum coating furnace from Huasheng has significantly improved our tool coating quality. Highly recommended partners.",
    rating: 5
  },
  {
    name: "Sanjay Reddy",
    company: "Global MedTech",
    image: "/assets/images/testimonial_3.png",
    text: "Outstanding service and prompt delivery of spare parts. Greets team is always available for technical consultation.",
    rating: 5
  }
]

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="home">
      {/* Redesigned Hero Section: Single Banner with Key Message */}
      <section className="hero-main" style={{ backgroundImage: 'linear-gradient(rgba(10, 61, 107, 0.5), rgba(10, 61, 107, 0.8)), url("/assets/images/hero_main.png")' }}>
        <div className="container">
          <div className="hero-content animate-fade-in-up">
            <span className="hero-subtitle">India's Premier Industrial Dealership</span>
            <h1 className="hero-title">Advancing Manufacturing Through Global Technology</h1>
            <p className="hero-desc">
              We bring world-class surface finishing, vacuum coating, and heat treatment solutions from Italy, France, and China directly to the Indian industrial sector.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-accent btn-lg">View Our Solutions <FiArrowRight /></Link>
              <Link to="/quote" className="btn btn-outline-white btn-lg">Consult Our Experts</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content animate-fade-in-up">
              <span className="section-tag">About Greets Equipment</span>
              <h2>Your Strategic Partner in Advanced Manufacturing</h2>
              <p>
                We bring world-class industrial technologies to the Indian subcontinent. As exclusive representatives of global OEMs, we provide end-to-end solutions from consultation to commissioning.
              </p>
              <ul className="feature-list">
                <li><FiCheckCircle className="feature-icon" /> Official Indian representative for global industry leaders</li>
                <li><FiCheckCircle className="feature-icon" /> Highly skilled technical support and maintenance team</li>
                <li><FiCheckCircle className="feature-icon" /> Comprehensive spare parts inventory in India</li>
                <li><FiCheckCircle className="feature-icon" /> Custom-engineered solutions for diverse industries</li>
              </ul>
              <div className="about-actions">
                <Link to="/about" className="btn btn-primary">Our Journey <FiArrowRight /></Link>
                <Link to="/services" className="btn btn-outline">View Services</Link>
              </div>
            </div>
            <div className="about-image animate-fade-in-up animate-delay-2">
              <div className="image-stack">
                <img src="/assets/images/heat_treatment.png" alt="Industrial Facility" className="img-fluid rounded-shadow main-img" />

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section services-summary">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Do</span>
            <h2>Comprehensive Support Services</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid-cols-4">
            {services.map((service, index) => (
              <div className="service-simple-card" key={index}>
                <div className="service-icon-wrap">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands & Partners */}
      <section className="section partners-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Global Partners</span>
            <h2>Representing Excellence</h2>
            <div className="section-divider"></div>
          </div>

          <div className="partners-grid grid-cols-3">
            <div className="partner-card card h-100">
              <div className="partner-logo-wrap">
                <h3 className="partner-brand">NOVATEC S.r.l</h3>
                <span className="badge badge-primary">Italy</span>
              </div>
              <div className="partner-info">
                <p>Industrial ultrasonic cleaning and surface treatment systems for precision components.</p>
                <Link to="/dealerships/novatec" className="partner-link">Explore Novatec <FiArrowRight /></Link>
              </div>
            </div>

            <div className="partner-card card h-100">
              <div className="partner-logo-wrap">
                <h3 className="partner-brand">GUANGDONG HUASHENG</h3>
                <span className="badge badge-primary">China</span>
              </div>
              <div className="partner-info">
                <p>Advanced vacuum coating equipment (PVD, PECVD, DLC) for functional and decorative applications.</p>
                <Link to="/dealerships/huasheng" className="partner-link">Explore Huasheng <FiArrowRight /></Link>
              </div>
            </div>

            <div className="partner-card card h-100">
              <div className="partner-logo-wrap">
                <h3 className="partner-brand">FOURS BMI</h3>
                <span className="badge badge-primary">France</span>
              </div>
              <div className="partner-info">
                <p>Industrial vacuum furnaces for high-performance heat treatment and thermochemical processes.</p>
                <Link to="/dealerships/bmi" className="partner-link">Explore B.M.I. <FiArrowRight /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-products bg-dark-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag inverse">Premium Machinery</span>
            <h2 className="text-white">Featured Solutions</h2>
            <div className="section-divider"></div>
          </div>

          <div className="grid-cols-3">
            {products.map((product, index) => (
              <div className="product-card card" key={index}>
                <div className="product-img-wrap">
                  <img src={product.image} alt={product.name} />
                  <span className="product-brand-tag">{product.brand}</span>
                </div>
                <div className="product-card-body">
                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <Link to="/products" className="btn btn-outline btn-sm w-100">Product Details</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/products" className="btn btn-accent">View All Products <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section industries-section">
        <div className="container">
          <div className="about-grid reverse">
            <div className="about-image">
              <div className="industry-visual">
                <img src="/assets/images/industries_served.png" alt="Industries" className="img-fluid rounded-shadow" />
                <div className="floating-badge">
                  <FiSettings className="spin-icon" />
                  <span>Multisector Expertise</span>
                </div>
              </div>
            </div>
            <div className="about-content">
              <span className="section-tag">Our Reach</span>
              <h2>Industries We Serve</h2>
              <p>Our solutions cater to some of the most demanding industries with absolute precision and reliability.</p>

              <div className="industry-list">
                <div className="industry-item">
                  <div className="industry-dot"></div>
                  <div>
                    <h4>Aerospace & Aviation</h4>
                    <p>Critical engine components and airframe structures.</p>
                  </div>
                </div>
                <div className="industry-item">
                  <div className="industry-dot"></div>
                  <div>
                    <h4>Automotive & E-Mobility</h4>
                    <p>Precision drive-train parts and EV battery components.</p>
                  </div>
                </div>
                <div className="industry-item">
                  <div className="industry-dot"></div>
                  <div>
                    <h4>Medical & Surgical</h4>
                    <p>High-purity orthopedic implants and surgical tools.</p>
                  </div>
                </div>
                <div className="industry-item">
                  <div className="industry-dot"></div>
                  <div>
                    <h4>Tooling & Mold Making</h4>
                    <p>Wear-resistant coatings for high-cycle tooling.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner" style={{ backgroundImage: 'linear-gradient(rgba(10, 61, 107, 0.8), rgba(10, 61, 107, 0.9)), url("/assets/images/cta_bg.png")' }}>
            <div className="cta-content">
              <div className="cta-text">
                <h2>Ready to Elevate Your Production Quality?</h2>
                <p>Consult with our international technology experts to find the perfect solution for your manufacturing challenges.</p>
              </div>
              <div className="cta-actions">
                <Link to="/quote" className="btn btn-accent btn-lg">Request a Quote <FiArrowRight /></Link>
                <Link to="/contact" className="btn btn-outline-white btn-lg">Talk to an Expert</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Testimonials</span>
            <h2>What Our Clients Say</h2>
            <div className="section-divider"></div>
          </div>

          <div className="grid-cols-3">
            {testimonials.map((t, index) => (
              <div className="testimonial-card card" key={index}>
                <div className="rating">
                  {[...Array(t.rating)].map((_, i) => <FiStar key={i} className="star-icon filled" />)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-user">
                  <div className="user-icon">
                    {t.image ? <img src={t.image} alt={t.name} /> : <FiUser />}
                  </div>
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Common Enquiries</span>
            <h2>Frequently Asked Questions</h2>
            <div className="section-divider"></div>
          </div>

          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  <div className="faq-icon-toggle">
                    {activeFaq === index ? <FiMinus /> : <FiPlus />}
                  </div>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Enquiry Section */}
      <section className="section enquiry-section">
        <div className="container">
          <div className="enquiry-card">
            <div className="grid-cols-2">
              <div className="enquiry-info">
                <span className="section-tag inverse">Contact Us</span>
                <h2>Get a Quick Quote</h2>
                <p>Have a specific requirement? Fill out the form and our experts will get back to you within 24 hours.</p>

                <div className="contact-info-list">
                  <div className="contact-item">
                    <FiMail className="contact-icon" />
                    <div>
                      <h5>Email Us</h5>
                      <p>sales@greetsequipment.in</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FiPhone className="contact-icon" />
                    <div>
                      <h5>Call Us</h5>
                      <p>+91 98450 12345</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FiMapPin className="contact-icon" />
                    <div>
                      <h5>Our Office</h5>
                      <p>Bangalore, Karnataka, India</p>
                    </div>
                  </div>
                </div>

                <div className="social-links">
                  <a href="#" className="social-link"><FiFacebook /></a>
                  <a href="#" className="social-link"><FiTwitter /></a>
                  <a href="#" className="social-link"><FiLinkedin /></a>
                  <a href="#" className="social-link"><FiInstagram /></a>
                </div>
              </div>

              <div className="enquiry-form-wrap">
                <form className="enquiry-form">
                  <div className="form-group">
                    <input type="text" placeholder="Your Name" required />
                  </div>
                  <div className="form-group">
                    <input type="email" placeholder="Your Email" required />
                  </div>
                  <div className="form-group">
                    <select required>
                      <option value="">Interested in...</option>
                      <option value="novatec">Novatec Surface Finishing</option>
                      <option value="huasheng">Huasheng Vacuum Coating</option>
                      <option value="bmi">BMI Vacuum Furnaces</option>
                      <option value="service">Service & Support</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <textarea placeholder="Tell us about your requirement" rows="4" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg w-100">
                    Send Message <FiSend />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Integration */}
      <a
        href="https://wa.me/919845012345"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  )
}
