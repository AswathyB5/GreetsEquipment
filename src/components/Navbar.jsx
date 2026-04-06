import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import './Navbar.css'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Dealerships',
    path: '/dealerships',
    children: [
      { label: 'NOVATEC S.r.l — Italy', path: '/dealerships/novatec' },
      { label: 'Guangdong Huasheng — China', path: '/dealerships/huasheng' },
      { label: 'Fours Industriels B.M.I — France', path: '/dealerships/bmi' },
    ]
  },
  {
    label: 'Products',
    path: '/products',
    children: [
      { label: 'Ultrasonic Cleaning Systems', path: '/products/category/ultrasonic-cleaning' },
      { label: 'Surface Treatment Systems', path: '/products/category/surface-treatment' },
      { label: 'Vacuum Coating (PVD/PECVD/DLC)', path: '/products/category/vacuum-coating' },
      { label: 'Vacuum Furnaces', path: '/products/category/vacuum-furnaces' },
      { label: 'Heat Treatment Systems', path: '/products/category/heat-treatment' },
    ]
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = (label) => {
    setActiveDropdown(prev => prev === label ? null : label)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} ref={navRef}>
      <div className="container">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
            <div className="logo-mark">GE</div>
            <div className="logo-text">
              <span className="logo-name">Greets Equipment</span>
              <span className="logo-tagline">Pvt Ltd</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar-nav">
            {navLinks.map(link => (
              <div
                key={link.label}
                className="nav-item"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => link.children && setActiveDropdown(null)}
              >
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                  {link.children && <FiChevronDown size={14} className="nav-chevron" />}
                </NavLink>
                {link.children && activeDropdown === link.label && (
                  <div className="dropdown">
                    {link.children.map(child => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="dropdown-item"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <Link to="/quote" className="btn btn-accent navbar-cta">
            Request a Quote
          </Link>

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <div key={link.label} className="mobile-nav-item">
            {link.children ? (
              <>
                <button
                  className="mobile-nav-toggle"
                  onClick={() => toggleDropdown(link.label)}
                >
                  {link.label}
                  <FiChevronDown
                    size={16}
                    className={activeDropdown === link.label ? 'rotated' : ''}
                  />
                </button>
                {activeDropdown === link.label && (
                  <div className="mobile-dropdown">
                    <Link
                      to={link.path}
                      className="mobile-dropdown-item all"
                      onClick={() => setMobileOpen(false)}
                    >
                      View All {link.label}
                    </Link>
                    {link.children.map(child => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="mobile-dropdown-item"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={link.path}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            )}
          </div>
        ))}
        <Link
          to="/quote"
          className="btn btn-accent mobile-cta"
          onClick={() => setMobileOpen(false)}
        >
          Request a Quote
        </Link>
      </div>
    </header>
  )
}
