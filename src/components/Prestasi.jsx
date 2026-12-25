import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTrophy,
  FaMedal,
  FaCertificate,
  FaSearchPlus,
  FaTimes,
  FaCheckCircle
} from 'react-icons/fa';
import './Prestasi.css';

const achievements = [
  {
    id: 'kmipn-2026',
    title: 'Finalis KMIPN 2026',
    subtitle: 'Kategori Game Development (Aplikasi Permainan)',
    category: 'Kompetisi Nasional Mahasiswa',
    organizer: 'Politeknik Negeri Ujung Pandang (Tuan Rumah KMIPN)',
    year: '2026',
    desc: 'Lolos sebagai Finalis Kejuaraan Nasional Mahasiswa Bidang Informatika dan Komputer (KMIPN) melalui karya game simulasi perkuliahan orisinal "Niskala Masa" oleh Tim Soto Banjar Politala.',
    icon: <FaTrophy />,
    badgeColor: '#2563eb',
    image: '/KMIPN.png',
  },
  {
    id: 'best-project-2025',
    title: 'Best Project TEFA IT 2025',
    subtitle: 'Pengembangan Perangkat Lunak Terbaik',
    category: 'Penghargaan Institusi',
    organizer: 'TEFA IT Politeknik Negeri Tanah Laut',
    year: '2025',
    desc: 'Dianugerahi penghargaan proyek terbaik berkat dedikasi, kualitas arsitektur kode, dan implementasi sistem software handal di lingkungan Teaching Factory IT Politala.',
    icon: <FaMedal />,
    badgeColor: '#2563eb',
    image: '/Best Project.png',
  },
  {
    id: 'jwd-bnsp',
    title: 'Junior Web Developer',
    subtitle: 'Sertifikasi Kompetensi Profesi Nasional',
    category: 'Standar Kompetensi Kerja Nasional (SKKNI)',
    organizer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    year: '2025',
    desc: 'Memperoleh sertifikat kompetensi resmi profesi Junior Web Developer yang membuktikan kecakapan standar industri dalam pemrograman web, basis data, dan implementasi aplikasi.',
    icon: <FaCertificate />,
    badgeColor: '#2563eb',
    image: '/JWD.jpg',
  },
];

function Prestasi() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section className="prestasi section" id="prestasi">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FaTrophy /> Rekognisi & Kredensial
          </div>
          <h2 className="section-title">
            Prestasi & <span className="highlight">Sertifikasi Resmi</span>
          </h2>
          <p className="section-subtitle">
            Validasi kompetensi profesional dan rekam jejak prestasi di tingkat nasional maupun institusi.
          </p>
        </div>

        {/* Accolade Cards Grid */}
        <div className="prestasi-grid">
          {achievements.map((item, idx) => (
            <motion.div
              className="accolade-card"
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Media Thumbnail with Lightbox trigger */}
              <div
                className="accolade-thumb-box"
                onClick={() => setSelectedImage({ src: item.image, title: item.title })}
                title="Klik untuk memperbesar sertifikat"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="accolade-thumb-img"
                  loading="lazy"
                  width="500"
                  height="350"
                />
                <div className="accolade-thumb-overlay">
                  <span className="zoom-btn">
                    <FaSearchPlus /> Perbesar
                  </span>
                </div>
                <div className="accolade-year-chip font-mono">
                  {item.year}
                </div>
              </div>

              {/* Accolade Body */}
              <div className="accolade-body">
                <div className="accolade-meta-row">
                  <span className="accolade-icon-badge" style={{ color: item.badgeColor }}>
                    {item.icon}
                  </span>
                  <div className="accolade-org-info">
                    <span className="accolade-cat">{item.category}</span>
                    <span className="accolade-organizer">{item.organizer}</span>
                  </div>
                </div>

                <h3 className="accolade-title">{item.title}</h3>
                <h4 className="accolade-sub">{item.subtitle}</h4>
                <p className="accolade-desc">{item.desc}</p>

                <div className="accolade-footer">
                  <span className="verified-badge">
                    <FaCheckCircle className="verified-ic" /> Terverifikasi
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Modal / Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="lightbox-overlay"
              data-lenis-prevent
              onClick={() => setSelectedImage(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="lightbox-modal"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="lightbox-header">
                  <h4 className="lightbox-title">{selectedImage.title}</h4>
                  <button
                    type="button"
                    className="lightbox-close-btn"
                    onClick={() => setSelectedImage(null)}
                    aria-label="Tutup pratinjau"
                  >
                    <FaTimes />
                  </button>
                </div>
                <div className="lightbox-img-wrapper">
                  <img src={selectedImage.src} alt={selectedImage.title} className="lightbox-img" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Prestasi;
