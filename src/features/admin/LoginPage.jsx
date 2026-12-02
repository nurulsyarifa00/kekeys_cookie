import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cookie, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('kekeys123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const res = login(username, password);
      setIsLoading(false);
      if (res.success) {
        showToast({
          type: 'success',
          title: 'Login Berhasil',
          message: 'Selamat datang kembali di panel administrasi Kekeys Cookie.',
        });
        navigate('/admin/dashboard');
      } else {
        setError(res.message);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Top back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cocoa-700 hover:text-cocoa-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Pelanggan</span>
        </Link>

        {/* Card Login */}
        <Card className="p-8 sm:p-10 space-y-6 shadow-medium">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-card bg-cocoa-800 text-white flex items-center justify-center shadow-sm">
              <Cookie className="w-8 h-8 text-caramel-500" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-cocoa-950 tracking-tight">
              Login Admin Kekeys
            </h1>
            <p className="text-xs text-cocoa-700">
              Masukkan kredensial Anda untuk mengelola pesanan & stok.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username admin"
              required
              leftIcon={<User className="w-4 h-4" />}
            />

            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-cocoa-700 hover:text-cocoa-950 p-1"
                  aria-label="Tampilkan/Sembunyikan password"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            {error && (
              <div className="p-3 rounded-input bg-status-danger/10 border border-status-danger/30 text-status-danger text-xs font-medium">
                {error}
              </div>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isLoading}
              >
                Masuk ke Dashboard
              </Button>
            </div>
          </form>

          {/* Dummy notice helper */}
          <div className="p-3 bg-cream-100 rounded-input border border-cream-200 text-[11px] text-cocoa-700 text-center">
            <p className="font-semibold text-cocoa-950 mb-0.5">Kredensial Default Prototipe:</p>
            <p>Username: <code className="bg-white px-1.5 py-0.5 rounded font-mono text-cocoa-900">admin</code> | Password: <code className="bg-white px-1.5 py-0.5 rounded font-mono text-cocoa-900">kekeys123</code></p>
          </div>
        </Card>
      </div>
    </div>
  );
}
