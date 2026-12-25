import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaComments, FaTimes, FaPaperPlane, FaShieldAlt, FaUndo } from 'react-icons/fa';
import './AiChatWidget.css';

const MAX_CHARS = 280;
const MAX_SESSION_TURNS = 15;
const COOLDOWN_SECONDS = 3;

const QUICK_PROMPTS = [
  'Siapa Joko Bimantaro?',
  'Apa itu Banjar Script?',
  'Ceritakan tentang Game Niskala Masa',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Asisten AI khusus portofolio Joko Bimantaro. Silakan tanya tentang profil, Banjar Script, Game Niskala Masa, proyek, prestasi, atau kontak Joko.',
};

function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [userTurns, setUserTurns] = useState(0);

  const listEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || loading || cooldown > 0) return;

    if (userTurns >= MAX_SESSION_TURNS) {
      setErrorMsg('Batas chat sesi ini tercapai. Silakan hubungi Joko langsung melalui WhatsApp atau Email.');
      return;
    }

    if (text.length > MAX_CHARS) {
      setErrorMsg(`Pesan maksimal ${MAX_CHARS} karakter.`);
      return;
    }

    setErrorMsg('');
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setUserTurns((n) => n + 1);
    setCooldown(COOLDOWN_SECONDS);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          website: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMsg(data.error || 'Terjadi kendala saat menghubungi asisten AI.');
        return;
      }

      const replyText =
        typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : 'Maaf, saya hanya dapat menjawab pertanyaan seputar portofolio Joko Bimantaro.';

      setMessages((prev) => [
        ...prev,
        { id: `m-${Date.now()}`, role: 'model', text: replyText },
      ]);
    } catch {
      setErrorMsg('Koneksi gagal. Pastikan internet aktif atau coba lagi sebentar.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setErrorMsg('');
  };

  const limitReached = userTurns >= MAX_SESSION_TURNS;

  return (
    <div className="ai-widget-root">
      <AnimatePresence>
        {open && (
          <motion.section
            className="ai-chat-panel"
            role="dialog"
            aria-label="Asisten AI Portofolio Joko Bimantaro"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
          >
            {/* Header */}
            <div className="ai-chat-header">
              <div className="ai-header-info">
                <span className="ai-avatar-badge font-mono">AI</span>
                <div>
                  <h3 className="ai-header-title">Asisten Portofolio</h3>
                  <span className="ai-header-sub">
                    <FaShieldAlt aria-hidden="true" /> Khusus info Joko Bimantaro
                  </span>
                </div>
              </div>
              <div className="ai-header-actions">
                <button
                  type="button"
                  className="ai-icon-btn"
                  onClick={handleReset}
                  title="Mulai ulang percakapan"
                  aria-label="Mulai ulang percakapan"
                >
                  <FaUndo aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="ai-icon-btn"
                  onClick={() => setOpen(false)}
                  title="Tutup chat (Esc)"
                  aria-label="Tutup chat"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="ai-chat-body">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`ai-msg-row ${msg.role === 'user' ? 'is-user' : 'is-model'}`}
                >
                  <div className="ai-msg-bubble">{msg.text}</div>
                </div>
              ))}

              {/* Quick Prompts (shown on fresh chat) */}
              {messages.length === 1 && !loading && (
                <div className="ai-quick-prompts">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="ai-quick-chip"
                      onClick={() => sendMessage(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="ai-msg-row is-model">
                  <div className="ai-msg-bubble ai-typing">Mengetik jawaban...</div>
                </div>
              )}

              {errorMsg && (
                <div className="ai-error-banner" role="alert">
                  {errorMsg}
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Input Form */}
            <form className="ai-chat-form" onSubmit={handleSubmit}>
              {/* Hidden honeypot for bots */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="ai-honeypot"
              />

              <div className="ai-input-row">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
                  placeholder={
                    limitReached
                      ? 'Batas chat sesi tercapai'
                      : cooldown > 0
                        ? `Tunggu ${cooldown} dtk...`
                        : 'Tanya soal proyek, CV, atau kontak...'
                  }
                  disabled={loading || limitReached}
                  maxLength={MAX_CHARS}
                  aria-label="Ketik pertanyaan tentang Joko Bimantaro"
                />
                <motion.button
                  type="submit"
                  className="ai-send-btn"
                  disabled={loading || cooldown > 0 || limitReached || !input.trim()}
                  aria-label="Kirim pesan"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                >
                  <FaPaperPlane aria-hidden="true" />
                </motion.button>
              </div>
              <div className="ai-form-meta">
                <span>Ditenagai Gemini · Khusus web ini</span>
                <span className="font-mono">
                  {input.length}/{MAX_CHARS}
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        className={`ai-fab-btn ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Tutup Asisten AI' : 'Buka Asisten AI Joko Bimantaro'}
        title="Tanya Asisten AI"
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      >
        {open ? <FaTimes aria-hidden="true" /> : <FaComments aria-hidden="true" />}
        {!open && <span className="ai-fab-label">Tanya AI</span>}
      </motion.button>
    </div>
  );
}

export default AiChatWidget;
