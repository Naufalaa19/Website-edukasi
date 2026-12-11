import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useAuth } from '../lib/auth';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const { ready } = useAuth();
  useEffect(() => {
    if (!ready && pathname !== '/admin') return;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Menuju bagian tertentu (mis. /#materi); coba beberapa kali sampai halaman selesai dirender
    let id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* gunakan fragmen apa adanya */ }
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el) {
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 64;
        const top = el.getBoundingClientRect().top + window.scrollY - margin;
        window.scrollTo({ top, behavior: 'instant' });
        clearInterval(timer);
      } else if (++tries > 30) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash, ready]);
  return null;
}
