import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import CustomerLayout from './components/common/CustomerLayout';
import AdminLayout from './components/common/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Customer Pages
import HomePage from './features/customer/HomePage';
import CatalogPage from './features/customer/CatalogPage';
import OrderPage from './features/customer/OrderPage';

// Admin Pages
import LoginPage from './features/admin/LoginPage';
import DashboardPage from './features/admin/DashboardPage';
import ProductsPage from './features/admin/ProductsPage';
import PoPeriodsPage from './features/admin/PoPeriodsPage';
import OrdersPage from './features/admin/OrdersPage';
import PaymentsPage from './features/admin/PaymentsPage';
import ShipmentsPage from './features/admin/ShipmentsPage';
import ReportsPage from './features/admin/ReportsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <ToastProvider>
            <Routes>
              {/* 1. Customer Area */}
              <Route path="/" element={<CustomerLayout />}>
                <Route index element={<HomePage />} />
                <Route path="katalog" element={<CatalogPage />} />
                <Route path="pesan" element={<OrderPage />} />
              </Route>

              {/* 2. Admin Auth */}
              <Route path="/admin/login" element={<LoginPage />} />

              {/* 3. Protected Admin Area */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="produk" element={<ProductsPage />} />
                <Route path="periode-po" element={<PoPeriodsPage />} />
                <Route path="pesanan" element={<OrdersPage />} />
                <Route path="pembayaran" element={<PaymentsPage />} />
                <Route path="pengiriman" element={<ShipmentsPage />} />
                <Route path="laporan" element={<ReportsPage />} />
              </Route>

              {/* 4. Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ToastProvider>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
