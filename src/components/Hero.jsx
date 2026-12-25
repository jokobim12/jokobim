import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaFolderOpen,
  FaMapMarkerAlt,
  FaTrophy,
  FaCertificate,
  FaMedal,
  FaHandPointer
} from 'react-icons/fa';
import BeachParallaxBg from './BeachParallaxBg';
import MagneticButton from './MagneticButton';
import './Hero.css';

// Ubah ke true kapan saja untuk mengaktifkan kembali background pantai 3D parallax
const ENABLE_BEACH_PARALLAX = false;

function InteractiveIdCard() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 220,
    damping: 20,
  });
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="id-card-stage">
      {/* Minimal Lanyard Strap & Metal Clip */}
      <div className="lanyard-strap-wrap" aria-hidden="true">
        <div className="lanyard-ribbon"></div>
        <div className="lanyard-clip"></div>
      </div>

      {/* Draggable & 3D Tiltable Physics ID Card */}
      <motion.div
        ref={cardRef}
        className="photo-card-clean id-card-3d"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        drag
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={0.28}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
        whileTap={{ cursor: 'grabbing', scale: 0.99 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="id-card-slot" aria-hidden="true"></div>
        <div className="id-card-topbar">
          <span className="id-org font-mono">TEFA IT · POLITALA</span>
          <span className="id-year font-mono">ID 2026</span>
        </div>

        <div className="id-photo-frame">
          <img
            src="/saya.jpg"
            alt="Joko Bimantaro"
            className="photo-main-clean"
            width="400"
            height="500"
            fetchPriority="high"
            draggable="false"
          />
        </div>

        <div className="photo-caption-clean">
          <div className="caption-head">
            <strong className="caption-name">Joko Bimantaro</strong>
            <span className="caption-status">
              <span className="status-solid-dot"></span> Aktif
            </span>
          </div>
          <div className="caption-domicile">
            <FaMapMarkerAlt className="loc-icon" aria-hidden="true" /> Takisung, Tanah Laut, Kalsel
          </div>
        </div>
      </motion.div>

      <div className="id-card-hint">
        <FaHandPointer aria-hidden="true" />
        <span>Arahkan kursor atau tarik kartu ID</span>
      </div>
    </div>
  );
}

function Hero() {
  const heroRef = useRef(null);

  return (
    <section className={`hero ${ENABLE_BEACH_PARALLAX ? 'hero-with-parallax' : ''}`} id="home" ref={heroRef}>
      {ENABLE_BEACH_PARALLAX && <BeachParallaxBg containerRef={heroRef} />}
      <div className="container hero-container-front">
        <div className="hero-grid">
          {/* Left Column: Clean Editorial Bio */}
          <motion.div
            className="hero-text-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge-tag">
              <span>Software &amp; Game Developer</span>
            </div>

            <h1 className="hero-name">
              JOKO BIMANTARO
            </h1>

            <p className="hero-bio">
              Mahasiswa D3 Teknologi Informasi di <strong>Politeknik Negeri Tanah Laut</strong>. Seorang <strong>Software &amp; Game Developer</strong>, perancangan bahasa pemrograman daerah <em>Banjar Script</em>, dan game simulasi <em>Niskala Masa</em> (Finalis KMIPN 2026).
            </p>

            {/* Simple, Crisp CTA Buttons */}
            <div className="hero-btn-group">
              <MagneticButton>
                <a href="#portfolio" className="btn btn-primary">
                  <FaFolderOpen /> Lihat Portofolio
                </a>
              </MagneticButton>
              <motion.a
                href="#contact"
                className="btn btn-secondary"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                Hubungi Saya
              </motion.a>
            </div>

            {/* Clean Highlight Badges */}
            <div className="hero-highlights-strip">
              <motion.div
                className="highlight-pill"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 16 }}
              >
                <FaTrophy className="pill-ic" />
                <span>Finalis KMIPN 2026</span>
              </motion.div>
              <motion.div
                className="highlight-pill"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 16 }}
              >
                <FaMedal className="pill-ic" />
                <span>Best Project TEFA 2025</span>
              </motion.div>
              <motion.div
                className="highlight-pill"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 16 }}
              >
                <FaCertificate className="pill-ic" />
                <span>Sertifikasi BNSP Junior Web Dev</span>
              </motion.div>
            </div>

            {/* Minimal Social Links */}
            <div className="hero-social-strip">
              <motion.a
                href="https://github.com/jokobim12"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="GitHub Profile"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                <FaGithub /> <span>GitHub</span>
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/joko-bimantaro"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="LinkedIn Profile"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                <FaLinkedin /> <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href="https://wa.me/6283112294396"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                title="WhatsApp"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                <FaWhatsapp /> <span>WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Physics ID Card */}
          <div className="hero-photo-col">
            <InteractiveIdCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
