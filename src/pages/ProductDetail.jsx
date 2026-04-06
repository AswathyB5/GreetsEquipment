import { useParams, Link } from 'react-router-dom';
import { 
  FiArrowRight, 
  FiCheckCircle, 
  FiSettings, 
  FiShield, 
  FiActivity, 
  FiMessageSquare,
  FiChevronRight,
  FiZap,
  FiTrendingUp
} from 'react-icons/fi';
import { getProductBySlug } from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary mt-4">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="page-wrapper product-detail-page">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/products">Portfolio</Link> / <span>{product.name}</span>
          </div>
          <h1>{product.name}</h1>
        </div>
      </div>

      <div className="container product-detail-grid">
        <div className="product-image-sticky animate-fade-in-up">
          <img src={product.image} alt={product.name} className="product-main-img" />
          <div className="cta-box">
            <h3>Ready to optimize your process?</h3>
            <p>Our experts are available to discuss technical specs and implementation.</p>
            <Link to="/quote" className="btn btn-accent w-100">Request Technical Proposal</Link>
          </div>
        </div>
        
        <div className="product-info-wrap animate-fade-in-up animate-delay-1">
          <span className="product-brand-badge">{product.brand}</span>
          <h2 className="product-title">{product.name}</h2>
          <p className="product-brief">{product.brief}</p>

          <div className="detail-section">
            <h2><FiSettings /> Technical Specifications</h2>
            <div className="spec-grid">
              {product.specifications.map((spec, i) => (
                <div key={i} className="spec-item">
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h2><FiShield /> Core Features</h2>
            <ul className="feature-check-list">
              {product.features.map((feat, i) => (
                <li key={i}>
                  <FiCheckCircle color="var(--accent)" /> <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h2><FiTrendingUp /> Key Benefits</h2>
            <div className="benefit-card-grid">
              {product.benefits.map((benefit, i) => (
                <div key={i} className="benefit-card">
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--off-white)' }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: '8px' }}>Have more questions?</h3>
              <p style={{ margin: 0 }}>Consult our technical experts for specific process requirements.</p>
            </div>
            <Link to="/support" className="btn btn-outline" style={{ whiteSpace: 'nowrap' }}>
              Enquire Now <FiMessageSquare />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
