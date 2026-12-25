import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { showToast } from './Toast';
import {
  FaSearch,
  FaUser,
  FaCode,
  FaGamepad,
  FaFolderOpen,
  FaTrophy,
  FaFileAlt,
  FaGithub,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaCopy,
  FaCheck,
  FaDownload,
  FaHome
} from 'react-icons/fa';
import './CommandPalette.css';

function CommandPalette({ open, setOpen }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, setOpen]);

  const navigateTo = (selector) => {
    setOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openExternal = (url) => {
    setOpen(false);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('jokobimantaro88@gmail.com');
    setCopiedEmail(true);
    showToast('Email jokobimantaro88@gmail.com disalin!');
    setTimeout(() => {
      setCopiedEmail(false);
      setOpen(false);
    }, 650);
  };

  if (!open) return null;

  return (
    <div
      className="cmdk-overlay"
      data-lenis-prevent
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div className="cmdk-dialog" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <Command label="Navigasi Cepat Portofolio">
          <div className="cmdk-input-wrap">
            <FaSearch className="cmdk-search-ic" aria-hidden="true" />
            <Command.Input
              placeholder="Ketik bagian atau aksi (contoh: Banjar Script, Niskala, WA, CV)..."
              autoFocus
            />
            <button type="button" className="cmdk-esc-btn font-mono" onClick={() => setOpen(false)}>
              ESC
            </button>
          </div>

          <Command.List className="cmdk-list" data-lenis-prevent>
            <Command.Empty className="cmdk-empty">
              Tidak ada menu atau aksi yang cocok.
            </Command.Empty>

            <Command.Group heading="Navigasi Halaman" className="cmdk-group">
              <Command.Item onSelect={() => navigateTo('#home')} className="cmdk-item">
                <FaHome className="cmdk-item-ic" />
                <span>Beranda</span>
                <span className="cmdk-hint">Hero & Ringkasan</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#about')} className="cmdk-item">
                <FaUser className="cmdk-item-ic" />
                <span>Tentang Saya</span>
                <span className="cmdk-hint">Profil & Keahlian</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#banjar-script')} className="cmdk-item">
                <FaCode className="cmdk-item-ic" />
                <span>Banjar Script IDE</span>
                <span className="cmdk-hint">Bahasa Pemrograman</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#niskala-masa')} className="cmdk-item">
                <FaGamepad className="cmdk-item-ic" />
                <span>Game Niskala Masa</span>
                <span className="cmdk-hint">Finalis KMIPN 2026</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#portfolio')} className="cmdk-item">
                <FaFolderOpen className="cmdk-item-ic" />
                <span>Portofolio Proyek</span>
                <span className="cmdk-hint">Web, Game, Kampus</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#prestasi')} className="cmdk-item">
                <FaTrophy className="cmdk-item-ic" />
                <span>Prestasi & Sertifikasi</span>
                <span className="cmdk-hint">KMIPN, TEFA, BNSP</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#cv')} className="cmdk-item">
                <FaFileAlt className="cmdk-item-ic" />
                <span>Riwayat & Unduh CV</span>
                <span className="cmdk-hint">Pendidikan & Pengalaman</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#activity')} className="cmdk-item">
                <FaGithub className="cmdk-item-ic" />
                <span>Aktivitas GitHub</span>
                <span className="cmdk-hint">Commit & Repo</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#map')} className="cmdk-item">
                <FaMapMarkerAlt className="cmdk-item-ic" />
                <span>Lokasi & Peta</span>
                <span className="cmdk-hint">Tanah Laut, Kalsel</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#contact')} className="cmdk-item">
                <FaEnvelope className="cmdk-item-ic" />
                <span>Kontak & Formulir</span>
                <span className="cmdk-hint">Kirim Pesan</span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="cmdk-sep" />

            <Command.Group heading="Aksi Cepat" className="cmdk-group">
              <Command.Item onSelect={handleCopyEmail} className="cmdk-item">
                {copiedEmail ? <FaCheck className="cmdk-item-ic" /> : <FaCopy className="cmdk-item-ic" />}
                <span>{copiedEmail ? 'Email Tersalin!' : 'Salin Alamat Email'}</span>
                <span className="cmdk-hint font-mono">jokobimantaro88@gmail.com</span>
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://niskala-masa.vercel.app/')} className="cmdk-item">
                <FaDownload className="cmdk-item-ic" />
                <span>Unduh Game Niskala Masa</span>
                <span className="cmdk-hint">Windows & Linux</span>
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://wa.me/6283112294396')} className="cmdk-item">
                <FaWhatsapp className="cmdk-item-ic" />
                <span>Chat via WhatsApp</span>
                <span className="cmdk-hint">Respon Cepat</span>
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://github.com/jokobim12')} className="cmdk-item">
                <FaGithub className="cmdk-item-ic" />
                <span>Buka Profil GitHub</span>
                <span className="cmdk-hint">@jokobim12</span>
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://linkedin.com/in/joko-bimantaro')} className="cmdk-item">
                <FaLinkedin className="cmdk-item-ic" />
                <span>Buka Profil LinkedIn</span>
                <span className="cmdk-hint">Joko Bimantaro</span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="cmdk-footer">
            <span>Gunakan panah atas/bawah & Enter untuk memilih</span>
            <span className="font-mono">Ctrl + K</span>
          </div>
        </Command>
      </div>
    </div>
  );
}

export default CommandPalette;
