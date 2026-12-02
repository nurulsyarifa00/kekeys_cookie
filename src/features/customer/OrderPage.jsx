import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function OrderPage() {
  const navigate = useNavigate();
  const { cart, activePeriod, updateCartQuantity, removeFromCart, clearCart, createOrder } = useData();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const totalAmount = cart.reduce((acc, curr) => acc + curr.subtotal, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Nama lengkap wajib diisi.';
    if (!formData.phone.trim()) {
      errors.phone = 'Nomor WhatsApp wajib diisi.';
    } else if (!/^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(formData.phone.trim())) {
      errors.phone = 'Format nomor WhatsApp tidak valid (contoh: 081234567890).';
    }
    if (!formData.address.trim()) errors.address = 'Alamat pengiriman lengkap wajib diisi.';
    return errors;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    if (!activePeriod) {
      showToast({
        type: 'error',
        title: 'PO Ditutup',
        message: 'Mohon maaf, periode PO saat ini sedang ditutup.',
      });
      return;
    }

    if (cart.length === 0) {
      showToast({
        type: 'warning',
        title: 'Keranjang Kosong',
        message: 'Silakan pilih minimal satu produk dari katalog terlebih dahulu.',
      });
      return;
    }

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast({
        type: 'error',
        title: 'Formulir Belum Lengkap',
        message: 'Silakan periksa kembali field bertanda bintang merah.',
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = createOrder({
        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          notes: formData.notes.trim(),
        },
        items: cart,
        source: 'Online',
        periodId: activePeriod.id,
      });

      clearCart();
      setIsSubmitting(false);
      setCompletedOrder(order);
      showToast({
        type: 'success',
        title: 'Pesanan Berhasil Diterima',
        message: `Pesanan ${order.id} telah tercatat di sistem Kekeys Cookie.`,
      });
    }, 700);
  };

  // If order was completed successfully
  if (completedOrder) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <Card className="text-center p-8 sm:p-12 space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-status-success/10 text-status-success flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <Badge variant="success" size="lg">Pesanan Diterima</Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-cocoa-950">
              Terima Kasih, {completedOrder.customer.name}!
            </h1>
            <p className="text-sm text-cocoa-700">
              Nomor Pesanan Anda: <strong className="text-cocoa-950 font-mono text-base">{completedOrder.id}</strong>
            </p>
          </div>

          <div className="p-4 bg-cream-100 rounded-input border border-cream-200 text-left text-xs sm:text-sm space-y-2">
            <div className="flex justify-between border-b border-cream-200 pb-2 font-semibold text-cocoa-950">
              <span>Rincian Item</span>
              <span>Subtotal</span>
            </div>
            {completedOrder.items.map((it, idx) => (
              <div key={idx} className="flex justify-between text-cocoa-800">
                <span>{it.quantity}x {it.productName} ({it.variantLabel})</span>
                <span>{formatRupiah(it.subtotal)}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-cream-200 flex justify-between font-bold text-cocoa-950 text-sm">
              <span>Total Pesanan</span>
              <span>{formatRupiah(completedOrder.totalAmount)}</span>
            </div>
          </div>

          <div className="p-3 bg-white rounded-input border border-cream-200 text-xs text-cocoa-700 text-left space-y-1">
            <p><strong>Alamat Pengiriman:</strong> {completedOrder.customer.address}</p>
            <p><strong>Nomor WhatsApp:</strong> {completedOrder.customer.phone}</p>
            <p><strong>Periode PO:</strong> {completedOrder.periodName}</p>
          </div>

          <p className="text-xs text-cocoa-700">
            Admin Kekeys Cookie akan menghubungi Anda melalui WhatsApp untuk konfirmasi pembayaran dan jadwal pengiriman.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Button variant="primary" onClick={() => setCompletedOrder(null)}>
              Buat Pesanan Baru
            </Button>
            <Link to="/katalog">
              <Button variant="secondary">
                Kembali ke Katalog
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-cream-200">
        <Link to="/katalog" className="p-2 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-cocoa-950">Formulir Pemesanan Pre-Order</h1>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Pastikan produk pesanan dan data pengiriman Anda sudah benar.
          </p>
        </div>
      </div>

      {/* Warning if PO is closed */}
      {!activePeriod && (
        <div className="p-4 rounded-input bg-status-danger/10 border border-status-danger/30 text-status-danger text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            Saat ini tidak ada periode PO yang terbuka. Anda tetap dapat melihat ringkasan, namun pengiriman pesanan baru dinonaktifkan.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Cart items (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-cocoa-950 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-caramel-500" />
              <span>Daftar Cookies yang Dipilih ({cart.length})</span>
            </h2>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-status-danger hover:underline flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Kosongkan</span>
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <Card variant="cream" className="text-center py-12 space-y-4">
              <ShoppingBag className="w-12 h-12 mx-auto text-cocoa-700/50" />
              <div className="space-y-1">
                <h3 className="font-bold text-cocoa-950 text-base">Belum Ada Cookies Dipilih</h3>
                <p className="text-xs text-cocoa-700 max-w-sm mx-auto">
                  Silakan buka katalog produk untuk memilih cookies lezat dan ukuran toples yang Anda inginkan.
                </p>
              </div>
              <Link to="/katalog">
                <Button size="sm">Buka Katalog Cookies</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <Card key={item.variantId} padding="sm" className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-14 h-14 rounded-input object-cover border border-cream-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-cocoa-950 truncate">
                        {item.productName}
                      </h4>
                      <p className="text-[11px] text-cocoa-700">
                        {item.variantLabel} • {formatRupiah(item.price)}
                      </p>
                      <p className="text-xs font-semibold text-cocoa-950 mt-0.5">
                        Subtotal: {formatRupiah(item.subtotal)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center border border-cream-200 rounded-input bg-cream-50 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.variantId, item.quantity - 1)}
                        className="p-1.5 text-cocoa-800 hover:bg-cream-200 transition-colors"
                        aria-label="Kurangi"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-cocoa-950">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.variantId, item.quantity + 1)}
                        className="p-1.5 text-cocoa-800 hover:bg-cream-200 transition-colors"
                        aria-label="Tambah"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.variantId)}
                      className="p-2 text-cocoa-700/60 hover:text-status-danger rounded-input transition-colors"
                      aria-label="Hapus item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}

              <div className="p-4 rounded-card bg-cream-100 border border-cream-200 flex items-center justify-between">
                <span className="text-sm font-semibold text-cocoa-800">Total Pembelian ({cart.reduce((a, b) => a + b.quantity, 0)} toples)</span>
                <span className="text-lg font-extrabold text-cocoa-950">{formatRupiah(totalAmount)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Customer Form & Submit (5 cols) */}
        <div className="lg:col-span-5">
          <Card className="sticky top-24 space-y-5">
            <div>
              <h2 className="text-base font-bold text-cocoa-950">Data Pemesan & Pengiriman</h2>
              <p className="text-xs text-cocoa-700 mt-0.5">
                Isi data diri untuk verifikasi dan pengiriman pesanan Anda.
              </p>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <Input
                label="Nama Lengkap"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Contoh: Siti Rahmawati"
                required
                error={formErrors.name}
              />

              <Input
                label="Nomor WhatsApp"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Contoh: 081234567890"
                required
                error={formErrors.phone}
                helperText="Konfirmasi rincian pembayaran akan dikirim ke nomor ini."
              />

              <Textarea
                label="Alamat Pengiriman Lengkap"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota/kabupaten..."
                required
                rows={3}
                error={formErrors.address}
              />

              <Textarea
                label="Catatan Khusus (Opsional)"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Misal: Kartu ucapan, titip di pos satpam, dll."
                rows={2}
              />

              <div className="pt-3 border-t border-cream-200 space-y-3">
                <div className="flex justify-between text-xs text-cocoa-700">
                  <span>Periode Pre-Order:</span>
                  <span className="font-semibold text-cocoa-950">{activePeriod?.name || 'Tidak ada'}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-cocoa-950">
                  <span>Total Tagihan:</span>
                  <span className="text-base text-caramel-600">{formatRupiah(totalAmount)}</span>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={cart.length === 0 || !activePeriod}
                >
                  Kirim Pesanan Pre-Order
                </Button>

                <p className="text-[11px] text-cocoa-700/80 text-center leading-relaxed">
                  Dengan mengklik tombol di atas, pesanan Anda akan dicatat oleh admin Kekeys Cookie. Pembayaran dilakukan secara manual setelah konfirmasi admin.
                </p>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
