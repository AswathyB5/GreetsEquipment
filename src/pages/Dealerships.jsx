import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const brands = [
  {
    id: 'novatec',
    name: 'NOVATEC S.r.l',
    origin: 'Italy',
    description: 'Specializes in the design, production, installation, and maintenance of industrial ultrasonic cleaning and surface treatment systems.',
    image: '/assets/images/novatec.png',
    tags: ['Ultrasonic Cleaning', 'Surface Treatment']
  },
  {
    id: 'huasheng',
    name: 'Guangdong Huasheng Nanotechnology',
    origin: 'China',
    description: 'Premier manufacturer specialized in vacuum coating equipment (PVD, PECVD, DLC) and surface treatment technology.',
    image: '/assets/images/huasheng.png',
    tags: ['PVD', 'PECVD', 'DLC', 'Vacuum Coating']
  },
  {
    id: 'bmi',
    name: 'Fours Industriels B.M.I.',
    origin: 'France',
    description: 'Premier designer and manufacturer of industrial vacuum furnaces specializing in heat treatment and thermochemical processes.',
    image: '/assets/images/bmi.png',
    tags: ['Vacuum Furnaces', 'Heat Treatment', 'Thermochemical']
  }
];

export default function Dealerships() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>Dealerships</span>
          </div>
          <h1 className="animate-fade-in-up">Our International Dealerships</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Global Partners</span>
            <h2>Representing World Leaders in India</h2>
            <p style={{ maxWidth: '800px', margin: '16px auto' }}>
              We are proud to be the exclusive partners for some of the most innovative and reliable industrial equipment manufacturers from Europe and Asia.
            </p>
          </div>

          <div className="dealerships-list" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            {brands.map((brand, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={brand.id} 
                  className="dealership-card card animate-fade-in-up" 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    overflow: 'hidden',
                    minHeight: '450px'
                  }}
                >
                  <div 
                    className="dealership-img-wrap" 
                    style={{ 
                      order: isEven ? 1 : 2,
                      minHeight: '400px'
                    }}
                  >
                    <img 
                      src={brand.image} 
                      alt={brand.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                  <div 
                    className="dealership-info" 
                    style={{ 
                      padding: '60px', 
                      display: 'flex', 
                      flexDirection: 'column', 
                      justifyContent: 'center',
                      order: isEven ? 2 : 1
                    }}
                  >
                    <div className="badge badge-primary" style={{ marginBottom: '16px', alignSelf: 'flex-start' }}>{brand.origin}</div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '20px', lineHeight: '1.1' }}>{brand.name}</h3>
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-mid)', marginBottom: '24px' }}>{brand.description}</p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
                      {brand.tags.map(tag => (
                        <span key={tag} className="badge" style={{ background: 'rgba(10, 61, 107, 0.05)', color: 'var(--primary)' }}>{tag}</span>
                      ))}
                    </div>
                    <Link to={`/dealerships/${brand.id}`} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                      View Detailed Profile <FiArrowRight />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
