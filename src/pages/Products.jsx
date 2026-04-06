import { useParams, Link } from 'react-router-dom';
import { FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { productsData, getAllCategories, getProductsByCategory } from '../data/products';

export default function Products() {
  const { id } = useParams();
  const categories = getAllCategories();

  // If a category ID is provided in URL, show only that category's section
  // Otherwise show all category sections that have products
  const displayCategories = id && id !== 'all' 
    ? categories.filter(cat => cat.id === id)
    : categories;

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Portfolio</span>
          </div>
          <h1 className="animate-fade-in-up">Industrial Equipment Portfolio</h1>
        </div>
      </div>

      {displayCategories.map((category, index) => {
        const categoryProducts = getProductsByCategory(category.id);
        
        // Don't render empty categories
        if (categoryProducts.length === 0) return null;

        return (
          <section key={category.id} className={`section ${index % 2 !== 0 ? 'bg-light' : ''}`}>
            <div className="container">
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '48px' }}>
                <span className="section-tag" style={{ background: 'rgba(10, 61, 107, 0.08)', color: 'var(--primary)' }}>
                  Equipment Segment
                </span>
                <h2 style={{ fontSize: '2.25rem', marginTop: '8px' }}>{category.title}</h2>
                <div className="section-divider" style={{ margin: '20px 0' }}></div>
              </div>

              <div className="grid-cols-3">
                {categoryProducts.map(product => (
                  <Link key={product.id} to={`/products/${product.slug}`} className="card product-item-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                      <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="hover-zoom" />
                      <span className="badge" style={{ position: 'absolute', top: '20px', left: '20px', background: 'rgba(10, 61, 107, 0.9)', color: 'white', backdropFilter: 'blur(4px)', padding: '6px 14px' }}>
                        {product.brand}
                      </span>
                    </div>
                    <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h3 style={{ fontSize: '1.35rem', marginBottom: '16px', color: 'var(--primary-dark)' }}>{product.name}</h3>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-mid)', marginBottom: '32px', flex: 1, lineHeight: '1.6' }}>
                        {product.brief}
                      </p>
                      <div style={{ borderTop: '1px solid var(--mid-gray)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          View Technical Specs
                        </span>
                        <FiArrowRight color="var(--accent)" size={20} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {displayCategories.length === 0 || (id && displayCategories.length === 0) ? (
        <section className="section">
          <div className="container text-center">
            <h3>Category no longer available or merged.</h3>
            <Link to="/products" className="btn btn-primary mt-4">View All Products</Link>
          </div>
        </section>
      ) : null}

      <section className="section bg-light">
        <div className="container">
          <div className="card" style={{ padding: '80px 60px', textAlign: 'center', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
            <h2 style={{ color: 'white', marginBottom: '24px', fontSize: '2.5rem' }}>Precision Engineered Solutions</h2>
            <p style={{ maxWidth: '800px', margin: '0 auto 48px', color: 'rgba(255,255,255,0.85)', fontSize: '1.2rem', lineHeight: '1.8' }}>
              We don't just sell machines; we provide technical excellence and process partnership. Consult our engineering team to define the right configuration for your specific volume and quality requirements.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/quote" className="btn btn-accent btn-lg" style={{ padding: '18px 48px' }}>Request a Custom Quote</Link>
              <Link to="/contact" className="btn btn-outline-white btn-lg" style={{ padding: '18px 48px' }}>Talk to an Expert</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
