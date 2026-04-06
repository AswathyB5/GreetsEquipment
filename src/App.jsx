import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Dealerships from './pages/Dealerships';
import Novatec from './pages/Novatec';
import Huasheng from './pages/Huasheng';
import BMI from './pages/BMI';
import Products from './pages/Products';
import Industries from './pages/Industries';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import Support from './pages/Support';
import FAQ from './pages/FAQ';

import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        
        {/* Dealerships */}
        <Route path="dealerships" element={<Dealerships />} />
        <Route path="dealerships/novatec" element={<Novatec />} />
        <Route path="dealerships/huasheng" element={<Huasheng />} />
        <Route path="dealerships/bmi" element={<BMI />} />

        {/* Products */}
        <Route path="products" element={<Products />} />
        <Route path="products/category/:id" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        
        {/* Main Nav */}
        <Route path="industries" element={<Industries />} />
        <Route path="services" element={<Services />} />
        <Route path="blog" element={<Blog />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="quote" element={<Quote />} />
        
        {/* Support */}
        <Route path="support" element={<Support />} />
        <Route path="faq" element={<FAQ />} />
      </Route>
    </Routes>
  );
}

export default App;
