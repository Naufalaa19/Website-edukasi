import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { materialGroups } from '../data/validatedMaterials';

const quickLinks = [
  { label: 'Beranda', href: '/' },
  { label: 'Materi Edukasi', href: '/materi' },
  { label: 'Games Gigi', href: '/games' },
  { label: 'Quiz Kesehatan', href: '/quiz' },
  { label: 'Papan Komentar', href: '/komentar' },
  { label: 'FAQ', href: '/#faq' },
];

export function Footer() {
  return (
    <footer id="kontak" className="bg-gray-900 text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                  <path d="M12 2C8 2 4 5 4 8c0 2 1 4 1 6s-1 4-1 6c0 1.5 1.5 2 3 2 1 0 2-.5 2.5-1.5L12 18l2.5 2.5C15 21.5 16 22 17 22c1.5 0 3-.5 3-2 0-2-1-4-1-6s1-4 1-6c0-3-4-6-8-6z"/>
                </svg>
              </div>
              <div>
                <span className="text-white font-bold text-lg leading-tight block">EduKesgi</span>
                <span className="text-gray-400 text-xs">Kesehatan Gigi & Mulut</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Portal edukasi kesehatan gigi dan mulut terpercaya untuk masyarakat Indonesia.
              Kami berkomitmen menyebarkan informasi yang akurat dan mudah dipahami.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-teal-400 text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-teal-500 rounded-full"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h3 className="text-white mb-4" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
              Topik Materi
            </h3>
            <ul className="space-y-2.5">
              {materialGroups.map(({ title }, index) => (
                <li key={title}>
                  <Link
                    to={`/materi#kelompok-${index + 1}`}
                    className="text-gray-400 hover:text-teal-400 text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-teal-500 rounded-full"></span>
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
              Kontak Kami
            </h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-teal-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Komplek Manglayang Regency</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-teal-500 flex-shrink-0" />
                <a href="tel:+6285721574807" className="text-gray-400 text-sm hover:text-teal-400">085721574807</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-teal-500 flex-shrink-0" />
                <a href="mailto:naufal06102003@gmail.com" className="text-gray-400 text-sm hover:text-teal-400">naufal06102003@gmail.com</a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm text-center">
            © 2025 EduKesgi. Semua hak dilindungi.
          </p>
          <p className="text-gray-600 text-xs text-center">
            Informasi di website ini bersifat edukatif dan bukan pengganti konsultasi dokter gigi.
          </p>
        </div>
      </div>
    </footer>
  );
}
