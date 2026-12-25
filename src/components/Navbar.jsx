import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaBars,
  FaTimes,
  FaCode,
  FaGamepad,
  FaFolderOpen,
  FaTrophy,
  FaUser,
  FaEnvelope,
  FaFileAlt,
  FaSearch
} from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
  { label: 'Tentang', href: '#about', icon: <FaUser /> },
  { label: 'Banjar Script', href: '#banjar-script', icon: <FaCode />, badge: 'Bahasa' },
  { label: 'Niskala Masa', href: '#niskala-masa', icon: <FaGamepad />, badge: 'KMIPN' },
  { label: 'Portofolio', href: '#portfolio', icon: <FaFolderOpen /> },
  { label: 'Prestasi', href: '#prestasi', icon: <FaTrophy /> },
  { label: 'CV', href: '#cv', icon: <FaFileAlt /> },
  { label: 'Kontak', href: '#contact', icon: <FaEnvelope /> },
];

function Navbar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 30);

          const sections = ['home', 'about', 'banjar-script', 'niskala-masa', 'portfolio', 'prestasi', 'cv', 'contact'];
          const scrollPos = window.scrollY + 140;

          for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(`#${id}`);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand */}
        <a href="#home" className="navbar-brand" onClick={(e) => handleNavClick(e, '#home')} aria-label="Beranda Joko Bimantaro">
          <div className="brand-badge">JB</div>
        </a>

        {/* Desktop Navigation with gliding active pill */}
        <nav className="navbar-links" aria-label="Navigasi Utama">
          {navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link-content">
                  {item.label}
                  {item.badge && <span className="nav-pill">{item.badge}</span>}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="navbar-actions">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={onOpenCommand}
            aria-label="Buka navigasi cepat (Ctrl+K)"
            title="Navigasi Cepat (Ctrl + K)"
          >
            <FaSearch className="cmd-trigger-ic" aria-hidden="true" />
            <span className="cmd-trigger-label">Cari</span>
            <kbd className="cmd-kbd font-mono">Ctrl K</kbd>
          </button>

          <a
            href="#contact"
            className="btn btn-primary btn-sm desktop-only"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Hubungi
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-content">
          <div className="mobile-links">
            <a
              href="#home"
              className={`mobile-link ${activeSection === '#home' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, '#home')}
            >
              Beranda
            </a>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`mobile-link ${activeSection === item.href ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span className="mobile-link-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-pill">{item.badge}</span>}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
