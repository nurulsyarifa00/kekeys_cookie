import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('kekeys_admin_auth') === 'true';
  });
  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem('kekeys_admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    // Kredensial default untuk demo admin: admin / kekeys123
    if (username.trim() === 'admin' && password === 'kekeys123') {
      const user = { username: 'admin', role: 'Owner & Admin', name: 'Keysha (Admin Kekeys)' };
      setIsAuthenticated(true);
      setAdminUser(user);
      localStorage.setItem('kekeys_admin_auth', 'true');
      localStorage.setItem('kekeys_admin_user', JSON.stringify(user));
      return { success: true };
    }
    return { success: false, message: 'Username atau password yang Anda masukkan salah.' };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('kekeys_admin_auth');
    localStorage.removeItem('kekeys_admin_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
