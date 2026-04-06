import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Column 1: About */}
            <div className="footer-col">
              <Link to="/" className="footer-logo">
                <div className="logo-mark">GE</div>
                <div className="logo-text">
                  <span className="logo-name">Greets Equipment</span>
                  <span className="logo-tagline">Pvt Ltd</span>
                </div>
              </Link>
              <p className="footer-desc">
                Premier dealerships for industrial machinery, representing global leaders in surface finishing, vacuum coating, and heat treatment technologies across India.
              </p>
              <div className="footer-social">
                <a href="#" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin size={18} /></a>
                <a href="#" aria-label="YouTube" title="YouTube"><FaYoutube size={18} /></a>
                <a href="#" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp size={18} /></a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="footer-col">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/about"><FiArrowRight size={12} /> About Us</Link></li>
                <li><Link to="/products"><FiArrowRight size={12} /> Products</Link></li>
                <li><Link to="/industries"><FiArrowRight size={12} /> Industries</Link></li>
                <li><Link to="/services"><FiArrowRight size={12} /> Services</Link></li>
                <li><Link to="/contact"><FiArrowRight size={12} /> Contact Us</Link></li>
              </ul>
            </div>

            {/* Column 3: Brands */}
            <div className="footer-col">
              <h4 className="footer-title">Our Dealerships</h4>
              <ul className="footer-links">
                <li><Link to="/dealerships/novatec"><FiArrowRight size={12} /> NOVATEC S.r.l (Italy)</Link></li>
                <li><Link to="/dealerships/huasheng"><FiArrowRight size={12} /> Guangdong Huasheng (China)</Link></li>
                <li><Link to="/dealerships/bmi"><FiArrowRight size={12} /> Fours Industriels B.M.I. (France)</Link></li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="footer-col">
              <h4 className="footer-title">Get in Touch</h4>
              <ul className="footer-contact">
                <li>
                  <FiMapPin className="contact-icon" />
                  <span>123 Industrial Area, Phase 2, Mumbai, Maharashtra 400001, India</span>
                </li>
                <li>
                  <FiPhone className="contact-icon" />
                  <span>+91 98765 43210<br/>+91 98765 01234</span>
                </li>
                <li>
                  <FiMail className="contact-icon" />
                  <span>info@greetsequipment.com<br/>sales@greetsequipment.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>&copy; {new Date().getFullYear()} Greets Equipment Pvt Ltd. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
