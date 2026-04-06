import { FiPhone, FiMail, FiMapPin, FiSend, FiClock } from 'react-icons/fi';
import { FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting Greets Equipment! Our team will get back to you shortly.');
  };

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>Contact</span>
          </div>
          <h1 className="animate-fade-in-up">Contact Us</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-cols-2" style={{ gap: '64px', alignItems: 'flex-start' }}>
            {/* Contact Info */}
            <div>
              <span className="section-tag">Let's Talk</span>
              <h2>How can we help?</h2>
              <p style={{ marginBottom: '40px' }}>
                Whether you're looking for technical support, have sales inquiries, or want to explore potential partnerships, our team is here to assist you.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div className="badge badge-primary" style={{ padding: '16px', borderRadius: '12px' }}>
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Visit Our Office</h4>
                    <p style={{ fontSize: '0.9rem' }}>123 Industrial Area, Phase 2, Mumbai, Maharashtra 400001, India</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div className="badge badge-primary" style={{ padding: '16px', borderRadius: '12px' }}>
                    <FiPhone size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Call Us</h4>
                    <p style={{ fontSize: '0.9rem' }}>+91 98765 43210 (Sales)<br />+91 98765 01234 (Support)</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div className="badge badge-primary" style={{ padding: '16px', borderRadius: '12px' }}>
                    <FiMail size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Email Us</h4>
                    <p style={{ fontSize: '0.9rem' }}>info@greetsequipment.com<br />sales@greetsequipment.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div className="badge badge-primary" style={{ padding: '16px', borderRadius: '12px' }}>
                    <FiClock size={24} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Business Hours</h4>
                    <p style={{ fontSize: '0.9rem' }}>Mon — Sat: 9:00 AM to 6:00 PM<br />Sun: Closed</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '48px' }}>
                <h4 style={{ marginBottom: '16px' }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <a href="#" style={{ color: 'var(--primary)', size: '24px' }}><FaLinkedin size={24} /></a>
                  <a href="#" style={{ color: 'var(--primary)', size: '24px' }}><FaYoutube size={24} /></a>
                  <a href="#" style={{ color: 'var(--primary)', size: '24px' }}><FaWhatsapp size={24} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card" style={{ padding: '48px', boxShadow: 'var(--shadow-lg)' }}>
              <h3 style={{ marginBottom: '24px' }}>Send a Message</h3>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Full Name *</label>
                    <input type="text" required placeholder="John Doe" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Company Name</label>
                    <input type="text" placeholder="Your Corp Ltd" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Email Address *</label>
                    <input type="email" required placeholder="john@example.com" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Phone Number *</label>
                    <input type="tel" required placeholder="+91 00000 00000" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Interest Area *</label>
                    <select style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem', background: 'white' }}>
                      <option>Industrial Cleaning (Novatec)</option>
                      <option>Vacuum Coating (Huasheng)</option>
                      <option>Vacuum Furnaces (BMI)</option>
                      <option>Technical Support</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Your Message *</label>
                  <textarea required placeholder="How can we help you?" rows={5} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.95rem', fontFamily: 'inherit' }}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                  Send Message <FiSend size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ height: '500px', width: '100%', background: '#e5e5e5' }}>
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: '1.2rem', color: '#6b7c93' }}>[Interactive Google Maps Integration Placeholder]</p>
        </div>
      </section>
    </div>
  );
}
