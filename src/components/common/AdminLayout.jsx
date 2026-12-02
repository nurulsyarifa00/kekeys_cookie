import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Cookie,
  Calendar,
  ClipboardList,
  CreditCard,
  Truck,
  FileText,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { adminUser, logout } = useAuth();
  const { activePeriod, resetToDefaultData } = useData();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Produk & Stok', path: '/admin/produk', icon: Cookie },
    { label: 'Periode PO', path: '/admin/periode-po', icon: Calendar },
    { label: 'Pesanan', path: '/admin/pesanan', icon: ClipboardList },
    { label: 'Pembayaran', path: '/admin/pembayaran', icon: CreditCard },
    { label: 'Pengiriman', path: '/admin/pengiriman', icon: Truck },
    { label: 'Laporan Pesanan', path: '/admin/laporan', icon: FileText },
  ];

  const handleLogout = () => {
    logout();
    showToast({ type: 'info', message: 'Anda telah berhasil keluar dari portal admin.' });
    navigate('/admin/login');
  };

  const handleResetData = () => {
    if (window.confirm('Reset data dummy ke kondisi awal? Seluruh perubahan lokal akan dikembalikan.')) {
      resetToDefaultData();
      showToast({ type: 'success', message: 'Data prototipe telah di-reset ke nilai default.' });
    }
  };

  // Find page title
  const currentMenu = menuItems.find((item) => location.pathname === item.path) || {
    label: 'Portal Admin',
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col md:flex-row text-cocoa-950 font-sans">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-cocoa-950/60 backdrop-blur-xs md:hidden no-print"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Desktop & Mobile Drawer */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-cocoa-950 text-white flex flex-col justify-between transition-transform duration-200 ease-in-out no-print ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Sidebar Header */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-cocoa-800">
            <Link to="/admin/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-card bg-cream-100 flex items-center justify-center text-cocoa-800 shadow-sm">
                <Cookie className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base tracking-tight text-white">Kekeys Cookie</span>
                <span className="text-[10px] text-caramel-500 font-semibold uppercase tracking-wider">
                  Admin Panel
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-cream-200 hover:text-white p-1 rounded"
              aria-label="Tutup sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)]">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-input text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cocoa-800 text-white font-semibold shadow-xs'
                      : 'text-cream-200/80 hover:bg-cocoa-900 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-caramel-500' : 'text-cream-300'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer / User Info */}
        <div className="p-4 border-t border-cocoa-800 space-y-3">
          <div className="px-3.5 py-2 rounded-input bg-cocoa-900/60 border border-cocoa-800 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-caramel-500 text-white flex items-center justify-center text-xs font-bold">
                K
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {adminUser?.name || 'Admin Kekeys'}
                </p>
                <p className="text-[10px] text-caramel-500 truncate">
                  {adminUser?.role || 'Administrator'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Keluar"
              className="text-cream-200/60 hover:text-status-danger p-1 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Quick links: customer preview & reset dummy */}
          <div className="flex items-center justify-between px-1 text-[11px] text-cream-200/60">
            <Link
              to="/"
              target="_blank"
              className="hover:text-caramel-500 flex items-center gap-1 transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Lihat Web Klien</span>
            </Link>
            <button
              onClick={handleResetData}
              title="Kembalikan data prototipe ke kondisi default"
              className="hover:text-caramel-500 flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Data</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 sm:h-20 bg-white border-b border-cream-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-soft no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-cocoa-950">
                {currentMenu.label}
              </h1>
              <p className="text-xs text-cocoa-700 hidden sm:block">
                Sistem Manajemen Pre-Order Kekeys Cookie
              </p>
            </div>
          </div>

          {/* Topbar Right Context */}
          <div className="flex items-center gap-3">
            {/* Active PO Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-100 border border-cream-200 text-xs text-cocoa-800">
              <span
                className={`w-2 h-2 rounded-full ${
                  activePeriod ? 'bg-status-success' : 'bg-status-warning'
                }`}
              />
              <span className="font-medium">
                {activePeriod ? `PO Terbuka: ${activePeriod.name}` : 'Tidak Ada PO Aktif'}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-input border border-cream-200 text-cocoa-700 hover:text-status-danger hover:border-status-danger/30 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
