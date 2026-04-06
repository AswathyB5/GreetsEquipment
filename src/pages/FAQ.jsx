import { useState } from 'react';
import { FiChevronDown, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const faqs = [
  { question: 'What is the standard warranty period for Novatec cleaning systems?', answer: 'Most NOVATEC S.r.l equipment comes with a standard 12-month manufacturer warranty. Extended warranty options are available upon request.' },
  { question: 'Do you provide on-site installation and operator training?', answer: 'Yes, we provide turnkey installation and comprehensive hands-on training for all the machines we supply through our dealerships.' },
  { question: 'Where do you source spare parts from?', answer: 'We source genuine spare parts directly from our global OEM partners: Novatec (Italy), Guangdong Huasheng (China), and BMI (France).' },
  { question: 'How quickly can I get technical support for my equipment?', answer: 'Our technical team is available 24/7 for phone support, and we aim to provide on-site presence within 24-48 hours depending on your location in India.' },
  { question: 'Can you customize equipment for my specific industry needs?', answer: 'Absolutely. We work closely with our global manufacturers to tailor industrial equipment for specific aerospace, automotive, or medical device requirements.' }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>FAQ</span>
          </div>
          <h1>Frequently Asked Questions</h1>
        </div>
      </div>

      <section className="section bg-light" style={{ paddingBottom: '40px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '24px' }}>How can we help you?</h2>
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiSearch color="#6b7c93" />
              <input type="text" placeholder="Search our FAQ..." style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '1rem' }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, index) => (
              <div key={index} className="card" style={{ overflow: 'hidden' }}>
                <button 
                  onClick={() => toggleFAQ(index)}
                  style={{ width: '100%', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                >
                  <h4 style={{ margin: 0, fontSize: '1.1rem', color: openIndex === index ? 'var(--primary)' : 'inherit' }}>{faq.question}</h4>
                  <FiChevronDown style={{ transform: openIndex === index ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
                </button>
                {openIndex === index && (
                  <div style={{ padding: '0 32px 24px', background: 'white' }}>
                    <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.6', color: '#6b7c93' }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Still have questions?</h2>
          <p style={{ margin: '16px 0 24px' }}>If you couldn't find the answer to your question, feel free to contact us directly.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            <Link to="/support" className="btn btn-outline">Technical Support</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
