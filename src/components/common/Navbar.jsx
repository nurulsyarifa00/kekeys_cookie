import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cookie, ShoppingBag, ShieldCheck, Menu, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function Navbar() {
  const location = useLocation();
  const { cart, activePeriod } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  const navLinks = [
    { label: 'Beranda', path: '/' },
    { label: 'Katalog Cookies', path: '/katalog' },
    { label: 'Pemesanan', path: '/pesan' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-cream-200 shadow-soft no-print">
      {/* Top announcement bar for active PO */}
      <div className="bg-cocoa-800 text-cream-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-caramel-500 animate-pulse" />
        <span>
          {activePeriod
            ? `Periode Aktif: ${activePeriod.name} — Pemesanan online sedang dibuka!`
            : 'Saat ini belum ada periode Pre-Order yang dibuka.'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-card bg-cream-100 border border-cream-200 flex items-center justify-center text-cocoa-800 group-hover:bg-caramel-500 group-hover:text-white transition-all shadow-sm">
            <Cookie className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-cocoa-950 group-hover:text-cocoa-800 transition-colors">
              Kekeys Cookie
            </span>
            <span className="text-[10px] text-caramel-600 font-medium tracking-wider uppercase -mt-1">
              Fresh Baked Pre-Order
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-2 rounded-input text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cream-100 text-cocoa-800 font-semibold shadow-xs'
                    : 'text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Right */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Order / Cart CTA */}
          <Link
            to="/pesan"
            className="relative flex items-center gap-2 bg-cocoa-800 hover:bg-cocoa-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 sm:py-2.5 rounded-input transition-all shadow-sm active:scale-95"
          >
            <ShoppingBag className="w-4 h-4 text-caramel-500" />
            <span className="hidden sm:inline">Pesan Sekarang</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold bg-caramel-500 text-white rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Admin link shortcut */}
          <Link
            to="/admin"
            title="Portal Kelola Admin"
            className="p-2 sm:px-3 sm:py-2 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input transition-colors text-xs font-medium flex items-center gap-1.5 border border-transparent hover:border-cream-200"
          >
            <ShieldCheck className="w-4 h-4 text-caramel-600" />
            <span className="hidden lg:inline">Admin</span>
          </Link>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input"
            aria-label="Toggle menu navigasi"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cream-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-input text-sm font-medium ${
                  isActive
                    ? 'bg-cream-100 text-cocoa-800 font-semibold'
                    : 'text-cocoa-700 hover:bg-cream-50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-cream-200">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-cocoa-700"
            >
              <ShieldCheck className="w-4 h-4 text-caramel-600" />
              <span>Masuk Portal Admin</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
