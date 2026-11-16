import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaFolderOpen,
  FaMapMarkerAlt,
  FaTrophy,
  FaCertificate,
  FaMedal
} from 'react-icons/fa';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Clean Editorial Bio */}
          <div className="hero-text-col">
            <div className="hero-badge-tag">
              <span>Software & Game Developer</span>
            </div>

            <h1 className="hero-name">
              JOKO BIMANTARO
            </h1>

            <p className="hero-bio">
              Mahasiswa D3 Teknologi Informasi di <strong>Politeknik Negeri Tanah Laut</strong>. Seorang <strong>Software & Game Developer</strong>, perancangan bahasa pemrograman daerah <em>Banjar Script</em>, dan game simulasi <em>Niskala Masa</em> (Finalis KMIPN 2026).
            </p>

            {/* Simple, Crisp CTA Buttons */}
            <div className="hero-btn-group">
              <a href="#portfolio" className="btn btn-primary">
                <FaFolderOpen /> Lihat Portofolio
              </a>
              <a href="#contact" className="btn btn-secondary">
                Hubungi Saya
              </a>
            </div>

            {/* Clean Highlight Badges */}
            <div className="hero-highlights-strip">
              <div className="highlight-pill">
                <FaTrophy className="pill-ic" />
                <span>Finalis KMIPN 2026</span>
              </div>
              <div className="highlight-pill">
                <FaMedal className="pill-ic" />
                <span>Best Project TEFA 2025</span>
              </div>
              <div className="highlight-pill">
                <FaCertificate className="pill-ic" />
                <span>Sertifikasi BNSP Junior Web Dev</span>
              </div>
            </div>

            {/* Minimal Social Links */}
            <div className="hero-social-strip">
              <a
                href="https://github.com/jokobim12"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="GitHub Profile"
              >
                <FaGithub /> <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/joko-bimantaro"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="LinkedIn Profile"
              >
                <FaLinkedin /> <span>LinkedIn</span>
              </a>
              <a
                href="https://wa.me/6283112294396"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="WhatsApp"
              >
                <FaWhatsapp /> <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Minimalist Portrait */}
          <div className="hero-photo-col">
            <div className="photo-card-clean">
              <img
                src="/saya.jpg"
                alt="Joko Bimantaro"
                className="photo-main-clean"
                width="400"
                height="500"
                fetchPriority="high"
              />
              {/* <div className="photo-caption-clean">
                <div className="caption-head">
                  <strong className="caption-name">Joko Bimantaro</strong>
                </div>
                <div className="caption-domicile">
                  <FaMapMarkerAlt className="loc-icon" /> Takisung, Tanah Laut, Kalsel
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
