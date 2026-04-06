import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import { FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import './Topbar.css'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="topbar-contact">
            <a href="tel:+919876543210" className="topbar-item">
              <FiPhone size={13} />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@greetsequipment.com" className="topbar-item">
              <FiMail size={13} />
              <span>info@greetsequipment.com</span>
            </a>
            <span className="topbar-item">
              <FiMapPin size={13} />
              <span>Mumbai, India</span>
            </span>
          </div>
          <div className="topbar-social">
            <a href="#" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin size={14} /></a>
            <a href="#" aria-label="YouTube" title="YouTube"><FaYoutube size={14} /></a>
            <a href="#" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp size={14} /></a>
          </div>
        </div>
      </div>
    </div>
  )
}
