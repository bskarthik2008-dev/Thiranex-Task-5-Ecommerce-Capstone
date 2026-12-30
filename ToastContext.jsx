import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);

/** Small confirmation messages ("Added to cart"). Also read aloud by screen readers (role="status"). */
export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const timer = useRef(null);

  const notify = useCallback((text) => {
    clearTimeout(timer.current);
    setMessage('');                                    // reset so repeating the same text is announced again
    requestAnimationFrame(() => setMessage(text));
    timer.current = setTimeout(() => setMessage(''), 3000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);
  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {message && <p className="toast">{message}</p>}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside <ToastProvider>');
  return context;
}
