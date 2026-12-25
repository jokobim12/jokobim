import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import './Toast.css';

export function showToast(message, type = 'success') {
  window.dispatchEvent(new CustomEvent('app-toast', { detail: { message, type } }));
}

function ToastContainer() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const handler = (e) => {
      const { message, type = 'success' } = e.detail || {};
      if (!message) return;
      setToast({ id: Date.now(), message, type });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2600);
    };

    window.addEventListener('app-toast', handler);
    return () => {
      window.removeEventListener('app-toast', handler);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-portal" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className={`toast-pill toast-${toast.type}`}
            initial={{ opacity: 0, y: 28, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          >
            {toast.type === 'info' ? (
              <FaInfoCircle className="toast-ic" aria-hidden="true" />
            ) : (
              <FaCheckCircle className="toast-ic" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
