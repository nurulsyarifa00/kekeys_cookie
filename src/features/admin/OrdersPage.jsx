import React, { useState } from 'react';
import { Search, Filter, Plus, Eye, MessageCircle, Globe, Calendar, User, Phone, MapPin } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';
import EmptyState from '../../components/ui/EmptyState';

export default function OrdersPage() {
  const { orders, products, poPeriods, activePeriod, createOrder } = useData();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('ALL');
  const [filterSource, setFilterSource] = useState('ALL');
  const [filterPayment, setFilterPayment] = useState('ALL');

  // Modals
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isAddManualOpen, setIsAddManualOpen] = useState(false);

  // Manual WhatsApp Order Form
  const [manualForm, setManualForm] = useState({
    name: '',
    phone: '',
    address: '',
    notes: 'Pesanan manual via WhatsApp',
    periodId: activePeriod?.id || (poPeriods[0]?.id || ''),
    items: [],
  });

  const [itemSelector, setItemSelector] = useState({
    productId: products[0]?.id || '',
    variantId: products[0]?.variants[0]?.id || '',
    quantity: 1,
  });

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  // Filter logic
  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.phone.includes(searchTerm);

    const matchesPeriod = filterPeriod === 'ALL' || ord.periodId === filterPeriod;
    const matchesSource = filterSource === 'ALL' || ord.source === filterSource;
    const matchesPayment = filterPayment === 'ALL' || ord.paymentStatus === filterPayment;

    return matchesSearch && matchesPeriod && matchesSource && matchesPayment;
  });

  // Handle adding item into manual order
  const handleAddItemToManual = () => {
    const prod = products.find((p) => p.id === itemSelector.productId);
    if (!prod) return;
    const variant = prod.variants.find((v) => v.id === itemSelector.variantId);
    if (!variant) return;

    if (itemSelector.quantity <= 0) {
      showToast({ type: 'warning', message: 'Jumlah pesanan harus lebih besar dari 0.' });
      return;
    }

    setManualForm((prev) => {
      const existing = prev.items.find((i) => i.productId === prod.id && i.variantId === variant.id);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((i) =>
            i.variantId === variant.id
              ? { ...i, quantity: i.quantity + itemSelector.quantity, subtotal: (i.quantity + itemSelector.quantity) * variant.price }
              : i
          ),
        };
      }
      return {
        ...prev,
        items: [
          ...prev.items,
          {
            productId: prod.id,
            productName: prod.name,
            variantId: variant.id,
            variantLabel: variant.label,
            price: variant.price,
            quantity: itemSelector.quantity,
            subtotal: itemSelector.quantity * variant.price,
          },
        ],
      };
    });
  };

  const handleRemoveItemFromManual = (index) => {
    setManualForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const handleSaveManualOrder = (e) => {
    e.preventDefault();
    if (!manualForm.name.trim()) {
      showToast({ type: 'error', message: 'Nama pemesan wajib diisi.' });
      return;
    }
    if (!manualForm.phone.trim()) {
      showToast({ type: 'error', message: 'Nomor WhatsApp wajib diisi.' });
      return;
    }
    if (manualForm.items.length === 0) {
      showToast({ type: 'error', message: 'Tambahkan minimal satu item cookies ke dalam pesanan.' });
      return;
    }

    const order = createOrder({
      customer: {
        name: manualForm.name.trim(),
        phone: manualForm.phone.trim(),
        address: manualForm.address.trim() || 'Ambil di tempat / Dikonfirmasi via WA',
        notes: manualForm.notes.trim(),
      },
      items: manualForm.items,
      source: 'WhatsApp',
      periodId: manualForm.periodId,
    });

    showToast({
      type: 'success',
      title: 'Pesanan WhatsApp Tercatat',
      message: `Pesanan manual ${order.id} berhasil ditambahkan ke sistem.`,
    });

    setIsAddManualOpen(false);
    setManualForm({
      name: '',
      phone: '',
      address: '',
      notes: 'Pesanan manual via WhatsApp',
      periodId: activePeriod?.id || (poPeriods[0]?.id || ''),
      items: [],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Pengelolaan Pesanan</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Daftar seluruh pesanan masuk dari Form Online dan pesanan langsung via WhatsApp.
          </p>
        </div>

        <Button
          onClick={() => setIsAddManualOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
          className="bg-caramel-500 hover:bg-caramel-600 text-white"
        >
          + Catat Pesanan WhatsApp
        </Button>
      </div>

      {/* Filters & Search Bar */}
      <Card padding="sm" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-cocoa-700 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari no. pesanan, nama, no WA..."
              className="w-full text-xs py-2 pl-9 pr-3 rounded-input border border-cream-200 bg-white focus:outline-none focus:border-caramel-500"
            />
          </div>

          {/* Filter Period */}
          <select
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white focus:outline-none"
          >
            <option value="ALL">Semua Periode PO</option>
            {poPeriods.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Filter Source */}
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white focus:outline-none"
          >
            <option value="ALL">Semua Sumber (Online & WA)</option>
            <option value="Online">Online Form</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>

          {/* Filter Payment */}
          <select
            value={filterPayment}
            onChange={(e) => setFilterPayment(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white focus:outline-none"
          >
            <option value="ALL">Semua Status Bayar</option>
            <option value="Belum Dibayar">Belum Dibayar</option>
            <option value="Sudah Dibayar">Sudah Dibayar</option>
          </select>
        </div>
      </Card>

      {/* Orders Table */}
      <Card padding="none" className="overflow-hidden">
        {filteredOrders.length === 0 ? (
          <EmptyState
            title="Tidak Ada Pesanan Ditemukan"
            description="Tidak ada data pesanan yang cocok dengan kriteria pencarian atau filter yang dipilih."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
                <tr>
                  <th className="py-3 px-4">No. Pesanan</th>
                  <th className="py-3 px-4">Pemesan</th>
                  <th className="py-3 px-4">Periode PO</th>
                  <th className="py-3 px-4">Sumber</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Pembayaran</th>
                  <th className="py-3 px-4">Pengiriman</th>
                  <th className="py-3 px-4 text-right">Rincian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-cream-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-cocoa-950">
                      {ord.id}
                      <span className="block text-[11px] font-sans font-normal text-cocoa-700">
                        {new Date(ord.createdAt).toLocaleDateString('id-ID')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-cocoa-950">{ord.customer.name}</p>
                      <p className="text-xs text-cocoa-700">{ord.customer.phone}</p>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-cocoa-700">
                      {ord.periodName}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant={ord.source === 'WhatsApp' ? 'caramel' : 'info'} size="sm">
                        {ord.source === 'WhatsApp' ? (
                          <MessageCircle className="w-3 h-3 text-[#B98252]" />
                        ) : (
                          <Globe className="w-3 h-3 text-[#426B8A]" />
                        )}
                        <span>{ord.source}</span>
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-cocoa-950">
                      {formatRupiah(ord.totalAmount)}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant={ord.paymentStatus === 'Sudah Dibayar' ? 'success' : 'warning'} size="sm">
                        {ord.paymentStatus}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant={ord.shipmentStatus === 'Sudah Dikirim' ? 'success' : 'neutral'} size="sm">
                        {ord.shipmentStatus}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setSelectedOrder(ord)}
                        leftIcon={<Eye className="w-3.5 h-3.5" />}
                      >
                        Detail
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Modal Detail Pesanan */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Rincian Pesanan: ${selectedOrder.id}` : ''}
        maxWidth="max-w-2xl"
      >
        {selectedOrder && (
          <div className="space-y-5 text-xs sm:text-sm">
            {/* Customer & Order Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-card bg-cream-50 border border-cream-200">
              <div className="space-y-1.5">
                <p className="text-xs text-cocoa-700 uppercase font-semibold">Data Pemesan</p>
                <p className="font-bold text-cocoa-950 text-sm flex items-center gap-1.5">
                  <User className="w-4 h-4 text-caramel-500" />
                  {selectedOrder.customer.name}
                </p>
                <p className="text-cocoa-700 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-caramel-500" />
                  {selectedOrder.customer.phone}
                </p>
                <p className="text-cocoa-700 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-caramel-500 shrink-0 mt-0.5" />
                  <span>{selectedOrder.customer.address}</span>
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs text-cocoa-700 uppercase font-semibold">Informasi Transaksi</p>
                <p>
                  <strong>Periode PO:</strong> {selectedOrder.periodName}
                </p>
                <p>
                  <strong>Sumber:</strong> {selectedOrder.source}
                </p>
                <p>
                  <strong>Waktu Pesan:</strong> {new Date(selectedOrder.createdAt).toLocaleString('id-ID')}
                </p>
                {selectedOrder.customer.notes && (
                  <p className="p-2 rounded bg-white border border-cream-200 text-xs italic text-cocoa-800">
                    "{selectedOrder.customer.notes}"
                  </p>
                )}
              </div>
            </div>

            {/* Items List */}
            <div className="space-y-2">
              <h4 className="font-bold text-cocoa-950 uppercase text-xs tracking-wider">
                Cookies Dipesan
              </h4>
              <div className="border border-cream-200 rounded-input overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-cream-100 text-cocoa-800 font-semibold border-b border-cream-200">
                    <tr>
                      <th className="p-2.5">Item & Varian</th>
                      <th className="p-2.5">Harga Satuan</th>
                      <th className="p-2.5 text-center">Qty</th>
                      <th className="p-2.5 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-200 bg-white">
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-2.5">
                          <p className="font-bold text-cocoa-950">{item.productName}</p>
                          <p className="text-[11px] text-cocoa-700">{item.variantLabel}</p>
                        </td>
                        <td className="p-2.5">{formatRupiah(item.price)}</td>
                        <td className="p-2.5 text-center font-bold">{item.quantity}</td>
                        <td className="p-2.5 text-right font-semibold text-cocoa-950">
                          {formatRupiah(item.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-cream-50 font-bold border-t border-cream-200">
                    <tr>
                      <td colSpan="3" className="p-2.5 text-right">
                        Total Pesanan:
                      </td>
                      <td className="p-2.5 text-right text-sm text-cocoa-950">
                        {formatRupiah(selectedOrder.totalAmount)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Status Summary */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-input bg-cream-50 border border-cream-200">
                <span className="text-[11px] text-cocoa-700 block">Status Pembayaran</span>
                <Badge variant={selectedOrder.paymentStatus === 'Sudah Dibayar' ? 'success' : 'warning'} size="md" className="mt-1">
                  {selectedOrder.paymentStatus}
                </Badge>
                {selectedOrder.paymentDetails?.note && (
                  <p className="text-[11px] text-cocoa-700 mt-1">Ket: {selectedOrder.paymentDetails.note}</p>
                )}
              </div>

              <div className="p-3 rounded-input bg-cream-50 border border-cream-200">
                <span className="text-[11px] text-cocoa-700 block">Status Pengiriman</span>
                <Badge variant={selectedOrder.shipmentStatus === 'Sudah Dikirim' ? 'success' : 'neutral'} size="md" className="mt-1">
                  {selectedOrder.shipmentStatus}
                </Badge>
                {selectedOrder.shipmentDetails?.courier && (
                  <p className="text-[11px] text-cocoa-700 mt-1">Kurir: {selectedOrder.shipmentDetails.courier}</p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-cream-200 flex justify-end">
              <Button variant="secondary" onClick={() => setSelectedOrder(null)}>
                Tutup Rincian
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Add Manual WhatsApp Order */}
      <Modal
        isOpen={isAddManualOpen}
        onClose={() => setIsAddManualOpen(false)}
        title="Catat Pesanan Tambahan (WhatsApp)"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveManualOrder} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Nama Pemesan"
              value={manualForm.name}
              onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
              placeholder="Contoh: Ibu Rina (WA)"
              required
            />
            <Input
              label="Nomor WhatsApp"
              value={manualForm.phone}
              onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
              placeholder="Contoh: 081299887766"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Periode Pre-Order"
              value={manualForm.periodId}
              onChange={(e) => setManualForm({ ...manualForm, periodId: e.target.value })}
              options={poPeriods.map((p) => ({ value: p.id, label: p.name }))}
            />
            <Input
              label="Catatan Pesanan"
              value={manualForm.notes}
              onChange={(e) => setManualForm({ ...manualForm, notes: e.target.value })}
              placeholder="Keterangan tambahan pesanan WA..."
            />
          </div>

          <Textarea
            label="Alamat Pengiriman (Bisa diisi nanti jika ambil di toko)"
            value={manualForm.address}
            onChange={(e) => setManualForm({ ...manualForm, address: e.target.value })}
            placeholder="Alamat lengkap penerima..."
            rows={2}
          />

          {/* Item Selector */}
          <div className="p-3 bg-cream-50 rounded-card border border-cream-200 space-y-3">
            <h4 className="text-xs font-bold text-cocoa-950 uppercase tracking-wider">
              Pilih Cookies Untuk Ditambahkan:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <div className="sm:col-span-5">
                <select
                  value={itemSelector.productId}
                  onChange={(e) => {
                    const pid = e.target.value;
                    const prod = products.find((p) => p.id === pid);
                    setItemSelector({
                      ...itemSelector,
                      productId: pid,
                      variantId: prod?.variants[0]?.id || '',
                    });
                  }}
                  className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <select
                  value={itemSelector.variantId}
                  onChange={(e) => setItemSelector({ ...itemSelector, variantId: e.target.value })}
                  className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white"
                >
                  {products
                    .find((p) => p.id === itemSelector.productId)
                    ?.variants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} - {formatRupiah(v.price)} (Stok: {v.stock})
                      </option>
                    ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <input
                  type="number"
                  min="1"
                  value={itemSelector.quantity}
                  onChange={(e) => setItemSelector({ ...itemSelector, quantity: Number(e.target.value) })}
                  className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white text-center font-bold"
                />
              </div>

              <div className="sm:col-span-1">
                <Button size="sm" type="button" onClick={handleAddItemToManual} className="w-full">
                  +
                </Button>
              </div>
            </div>

            {/* Current Manual Items list */}
            {manualForm.items.length > 0 && (
              <div className="mt-2 border border-cream-200 rounded-input bg-white overflow-hidden">
                <div className="p-2 bg-cream-100 text-xs font-bold text-cocoa-950 flex justify-between">
                  <span>Item Dipilih ({manualForm.items.length})</span>
                  <span>
                    Total: {formatRupiah(manualForm.items.reduce((a, b) => a + b.subtotal, 0))}
                  </span>
                </div>
                <div className="divide-y divide-cream-200">
                  {manualForm.items.map((it, idx) => (
                    <div key={idx} className="p-2 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-cocoa-950">{it.productName}</span>
                        <span className="text-cocoa-700 ml-1.5">
                          ({it.variantLabel} x {it.quantity})
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-cocoa-950">{formatRupiah(it.subtotal)}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItemFromManual(idx)}
                          className="text-status-danger hover:underline text-xs"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-cream-200">
            <Button variant="secondary" onClick={() => setIsAddManualOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan Pesanan WhatsApp
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
