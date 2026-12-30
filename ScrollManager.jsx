import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every in-app navigation: scroll to the top and move keyboard/screen-reader focus to the main content,
 * which is what a normal page load would do. It does nothing on the very first page load.
 */
export default function ScrollManager() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}
