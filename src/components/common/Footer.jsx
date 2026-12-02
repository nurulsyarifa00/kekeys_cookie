import React from 'react';
import { Cookie, Heart, MapPin, Clock, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-cocoa-950 text-cream-100 border-t border-cocoa-800 pt-12 pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-cocoa-800/80">
          {/* Brand & Tagline */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-card bg-cream-100 flex items-center justify-center text-cocoa-800">
                <Cookie className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Kekeys Cookie</span>
            </div>
            <p className="text-xs text-cream-200/80 leading-relaxed max-w-sm">
              Sistem Informasi Pengelolaan Pesanan Pre-Order Cookies rumahan premium. Dibuat dengan bahan berkualitas tinggi, mentega pilihan, dan higienis.
            </p>
          </div>

          {/* PO Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-caramel-500 uppercase tracking-wider">
              Ketentuan Pre-Order
            </h4>
            <ul className="text-xs text-cream-200/80 space-y-2">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-caramel-500 shrink-0 mt-0.5" />
                <span>Cookies dipanggang segar sesuai pesanan dalam jadwal PO aktif.</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-caramel-500 shrink-0 mt-0.5" />
                <span>Pengiriman ke seluruh area Jadetabek & luar kota via ekspedisi khusus makanan.</span>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-caramel-500 uppercase tracking-wider">
              Kontak Layanan
            </h4>
            <div className="text-xs text-cream-200/80 space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-caramel-500 shrink-0" />
                <span>WhatsApp: 0812-3456-7890</span>
              </p>
              <p className="text-[11px] text-cream-200/60">
                Jam Operasional: Senin – Sabtu, 08.00 – 20.00 WIB
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-200/60 gap-3">
          <p>© {new Date().getFullYear()} Kekeys Cookie. Hak cipta dilindungi.</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Sistem Manajemen Pre-Order Kekeys Cookie</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
