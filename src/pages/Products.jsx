import { FiChevronRight, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'ultrasonic-cleaning', title: 'Ultrasonic Cleaning Systems', count: 12, image: '/assets/images/novatec.png' },
  { id: 'surface-treatment', title: 'Surface Treatment Systems', count: 8, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2670&auto=format&fit=crop' },
  { id: 'vacuum-coating', title: 'Vacuum Coating (PVD/PECVD/DLC)', count: 15, image: '/assets/images/huasheng.png' },
  { id: 'vacuum-furnaces', title: 'Vacuum Furnaces', count: 10, image: '/assets/images/bmi.png' },
  { id: 'heat-treatment', title: 'Heat Treatment Systems', count: 6, image: '/assets/images/heat_treatment.png' }
];

export default function Products() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Products</span>
          </div>
          <h1 className="animate-fade-in-up">Industrial Equipment Portfolio</h1>
        </div>
      </div>

      <section className="section bg-light" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h2 style={{ marginBottom: '8px' }}>Browse Categories</h2>
              <p>Explore our complete range of high-performance industrial machinery.</p>
            </div>
            <div className="card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', minWidth: '300px' }}>
              <FiSearch color="#6b7c93" />
              <input type="text" placeholder="Search for products or models..." style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '1rem' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-cols-3">
            {categories.map(cat => (
              <Link key={cat.id} to={`/products/${cat.id}`} className="card" style={{ height: '400px', position: 'relative', overflow: 'hidden' }}>
                <img src={cat.image} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(10, 61, 107, 0.95))', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', color: 'white' }}>
                  <span className="badge badge-accent" style={{ alignSelf: 'flex-start', marginBottom: '12px' }}>{cat.count} Products</span>
                  <h3 style={{ color: 'white', marginBottom: '16px' }}>{cat.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                    View Equipment Selection <FiChevronRight />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="card" style={{ padding: '60px', textAlign: 'center', background: 'var(--primary)', color: 'white' }}>
            <h2 style={{ color: 'white', marginBottom: '24px' }}>Need a customized solution?</h2>
            <p style={{ maxWidth: '700px', margin: '0 auto 32px', color: 'rgba(255,255,255,0.8)' }}>
              Our engineering team specializes in tailoring global technologies to your specific production requirements. Let's discuss your project today.
            </p>
            <Link to="/quote" className="btn btn-accent">Request Custom Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
