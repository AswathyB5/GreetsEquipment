import { FiChevronRight, FiClock, FiUser, FiTag } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const posts = [
  { id: 1, title: 'Advances in Industrial Ultrasonic Cleaning for Automotive Parts', date: 'Oct 24, 2025', author: 'Greets Tech Team', category: 'Innovation', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop', summary: 'Explore how current ultrasonic technologies are optimizing cleaning efficiency for complex automotive engine and transmission components.' },
  { id: 2, title: 'Vacuum Coating (PVD) vs DLC: Which is Right for Your Product?', date: 'Nov 12, 2025', author: 'Dr. Ramesh Kumar', category: 'Technology', image: 'https://images.unsplash.com/photo-1587848694089-61f22ba5427d?q=80&w=2670&auto=format&fit=crop', summary: 'A comprehensive comparison between PVD and DLC coatings, their properties, advantages, and specific industrial application cases.' },
  { id: 3, title: 'Maintaining Precision in Vacuum Furnaces for High-End Aerospace Components', date: 'Dec 05, 2025', author: 'Sanjay Sharma', category: 'Maintenance', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2670&auto=format&fit=crop', summary: 'Critical maintenance steps to ensure your vacuum furnaces perform consistently for aerospace heat treatment compliance.' }
];

export default function Blog() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Blog & Insights</span>
          </div>
          <h1>Industry Insights & News</h1>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-cols-1" style={{ display: 'grid', gap: '48px' }}>
            {posts.map(post => (
              <div key={post.id} className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 450px) 1fr', overflow: 'hidden' }}>
                <div style={{ height: '350px' }}>
                  <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'white' }}>
                  <div style={{ display: 'flex', gap: '20px', marginBottom: '16px', color: '#6b7c93', fontSize: '0.85rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiClock /> {post.date}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiUser /> {post.author}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FiTag /> {post.category}</span>
                  </div>
                  <h3 style={{ fontSize: '1.7rem', marginBottom: '20px' }}>{post.title}</h3>
                  <p style={{ marginBottom: '24px' }}>{post.summary}</p>
                  <Link to={`/blog/${post.id}`} className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>
                    Read Full Article <FiChevronRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '64px', textAlign: 'center' }}>
            <button className="btn btn-primary">Load More Articles</button>
          </div>
        </div>
      </section>
    </div>
  );
}
