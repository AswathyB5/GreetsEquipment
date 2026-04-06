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
          <h1>Our International Dealerships</h1>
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

          <div className="grid-cols-1" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {brands.map((brand, index) => (
              <div key={brand.id} className="card" style={{ display: 'grid', gridTemplateColumns: index % 2 === 0 ? '1fr 1.2fr' : '1.2fr 1fr', overflow: 'hidden' }}>
                {index % 2 === 0 ? (
                  <>
                    <div style={{ height: '400px' }}>
                      <img src={brand.image} alt={brand.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <div className="badge badge-primary" style={{ marginBottom: '16px' }}>{brand.origin}</div>
                      <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>{brand.name}</h3>
                      <p style={{ marginBottom: '24px' }}>{brand.description}</p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
                        {brand.tags.map(tag => (
                          <span key={tag} className="badge" style={{ background: '#f1f3f6', color: '#6b7c93' }}>{tag}</span>
                        ))}
                      </div>
                      <Link to={`/dealerships/${brand.id}`} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                        View Detailed Profile <FiArrowRight />
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center', order: 2 }}>
                      <div className="badge badge-primary" style={{ marginBottom: '16px' }}>{brand.origin}</div>
                      <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>{brand.name}</h3>
                      <p style={{ marginBottom: '24px' }}>{brand.description}</p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
                        {brand.tags.map(tag => (
                          <span key={tag} className="badge" style={{ background: '#f1f3f6', color: '#6b7c93' }}>{tag}</span>
                        ))}
                      </div>
                      <Link to={`/dealerships/${brand.id}`} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                        View Detailed Profile <FiArrowRight />
                      </Link>
                    </div>
                    <div style={{ height: '400px', order: 1 }}>
                      <img src={brand.image} alt={brand.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
