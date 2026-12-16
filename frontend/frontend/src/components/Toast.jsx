import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertIcon, CheckIcon, InfoIcon, XIcon } from './Icons';

const ToastContext = createContext(null);

const DURATION = 4200;

const icons = {
  success: <CheckIcon size={16} />,
  error: <AlertIcon size={16} />,
  info: <InfoIcon size={16} />,
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (type, message) => {
      counter.current += 1;
      const id = counter.current;
      setToasts((list) => [...list.slice(-3), { id, type, message }]);
      window.setTimeout(() => dismiss(id), DURATION);
    },
    [dismiss]
  );

  const value = useMemo(
    () => ({
      success: (message) => push('success', message),
      error: (message) => push('error', message),
      info: (message) => push('info', message),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              className={`toast toast-${toast.type}`}
              role="status"
              initial={{ opacity: 0, x: 90, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, x: 90, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <span className="toast-icon">{icons[toast.type]}</span>
              <span className="toast-message">{toast.message}</span>
              <button type="button" className="toast-close" aria-label="Dismiss" onClick={() => dismiss(toast.id)}>
                <XIcon size={14} />
              </button>
              <span className="toast-progress" style={{ animationDuration: `${DURATION}ms` }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
