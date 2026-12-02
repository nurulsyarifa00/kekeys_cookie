import React, { useState } from 'react';
import { CreditCard, CheckCircle2, Clock, Search, Edit3, DollarSign, Calendar } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import EmptyState from '../../components/ui/EmptyState';

export default function PaymentsPage() {
  const { orders, updatePayment, poPeriods } = useData();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPeriod, setFilterPeriod] = useState('ALL');

  // Modal payment state
  const [editingOrder, setEditingOrder] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    status: 'Sudah Dibayar',
    amount: 0,
    note: '',
    recordedAt: '',
  });

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || ord.paymentStatus === filterStatus;
    const matchesPeriod = filterPeriod === 'ALL' || ord.periodId === filterPeriod;
    return matchesSearch && matchesStatus && matchesPeriod;
  });

  const handleOpenPaymentModal = (order) => {
    setEditingOrder(order);
    setPaymentForm({
      status: order.paymentStatus || 'Sudah Dibayar',
      amount: order.paymentDetails?.amount || order.totalAmount,
      note: order.paymentDetails?.note || 'Transfer Bank / QRIS',
      recordedAt:
        order.paymentDetails?.recordedAt || new Date().toISOString().slice(0, 16),
    });
  };

  const handleSavePayment = (e) => {
    e.preventDefault();
    if (!editingOrder) return;

    updatePayment(editingOrder.id, {
      status: paymentForm.status,
      amount: Number(paymentForm.amount),
      note: paymentForm.note.trim(),
      recordedAt: paymentForm.status === 'Sudah Dibayar' ? paymentForm.recordedAt : null,
    });

    showToast({
      type: 'success',
      title: 'Status Pembayaran Diperbarui',
      message: `Status pesanan ${editingOrder.id} berhasil diubah menjadi "${paymentForm.status}".`,
    });

    setEditingOrder(null);
  };

  const totalPaid = orders
    .filter((o) => o.paymentStatus === 'Sudah Dibayar')
    .reduce((a, b) => a + b.totalAmount, 0);

  const totalUnpaid = orders
    .filter((o) => o.paymentStatus === 'Belum Dibayar')
    .reduce((a, b) => a + b.totalAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Pengelolaan Pembayaran</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Catat pelunasan pembayaran pelanggan dan pantau status transaksi pre-order.
          </p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-4 bg-white border border-cream-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-cocoa-700 uppercase">Sudah Dibayar (Lunas)</span>
            <p className="text-xl sm:text-2xl font-extrabold text-status-success font-mono">
              {formatRupiah(totalPaid)}
            </p>
            <p className="text-[11px] text-cocoa-700">
              {orders.filter((o) => o.paymentStatus === 'Sudah Dibayar').length} transaksi lunas
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-status-success/10 text-status-success flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </Card>

        <Card className="p-4 bg-white border border-cream-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-cocoa-700 uppercase">Belum Dibayar (Tertunda)</span>
            <p className="text-xl sm:text-2xl font-extrabold text-status-warning font-mono">
              {formatRupiah(totalUnpaid)}
            </p>
            <p className="text-[11px] text-cocoa-700">
              {orders.filter((o) => o.paymentStatus === 'Belum Dibayar').length} transaksi menunggu
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-status-warning/10 text-status-warning flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card padding="sm" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-cocoa-700 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari no. pesanan atau nama..."
              className="w-full text-xs py-2 pl-9 pr-3 rounded-input border border-cream-200 bg-white"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white"
          >
            <option value="ALL">Semua Status Pembayaran</option>
            <option value="Belum Dibayar">Belum Dibayar</option>
            <option value="Sudah Dibayar">Sudah Dibayar</option>
          </select>

          <select
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white"
          >
            <option value="ALL">Semua Periode PO</option>
            {poPeriods.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        {filteredOrders.length === 0 ? (
          <EmptyState
            title="Tidak Ada Data Pembayaran"
            description="Tidak ada pesanan yang sesuai dengan filter pencarian."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
                <tr>
                  <th className="py-3 px-4">No. Pesanan</th>
                  <th className="py-3 px-4">Pemesan</th>
                  <th className="py-3 px-4">Total Tagihan</th>
                  <th className="py-3 px-4">Status Bayar</th>
                  <th className="py-3 px-4">Catatan / Waktu Bayar</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-cream-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-cocoa-950">
                      {ord.id}
                      <span className="block text-[11px] font-sans font-normal text-cocoa-700">
                        {ord.periodName}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-cocoa-950">{ord.customer.name}</p>
                      <p className="text-xs text-cocoa-700">{ord.customer.phone}</p>
                    </td>

                    <td className="py-3.5 px-4 font-extrabold text-cocoa-950">
                      {formatRupiah(ord.totalAmount)}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge
                        variant={ord.paymentStatus === 'Sudah Dibayar' ? 'success' : 'warning'}
                        dot
                        size="md"
                      >
                        {ord.paymentStatus}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-cocoa-700">
                      {ord.paymentDetails?.recordedAt ? (
                        <div>
                          <p className="font-medium text-cocoa-950">
                            {new Date(ord.paymentDetails.recordedAt).toLocaleString('id-ID')}
                          </p>
                          <p className="text-[11px] text-cocoa-700">{ord.paymentDetails.note || '-'}</p>
                        </div>
                      ) : (
                        <span className="text-cocoa-700/60 italic">Belum dicatat</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Button
                        size="sm"
                        variant={ord.paymentStatus === 'Sudah Dibayar' ? 'secondary' : 'primary'}
                        onClick={() => handleOpenPaymentModal(ord)}
                        leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                      >
                        Ubah Status
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Modal Update Payment */}
      <Modal
        isOpen={!!editingOrder}
        onClose={() => setEditingOrder(null)}
        title={editingOrder ? `Catat Pembayaran: ${editingOrder.id}` : ''}
        maxWidth="max-w-md"
      >
        {editingOrder && (
          <form onSubmit={handleSavePayment} className="space-y-4">
            <div className="p-3 bg-cream-50 rounded-input border border-cream-200 text-xs space-y-1">
              <p><strong>Nama Pemesan:</strong> {editingOrder.customer.name}</p>
              <p><strong>Nomor WhatsApp:</strong> {editingOrder.customer.phone}</p>
              <p><strong>Total Tagihan:</strong> <span className="font-bold text-sm text-cocoa-950">{formatRupiah(editingOrder.totalAmount)}</span></p>
            </div>

            <Select
              label="Status Pembayaran"
              value={paymentForm.status}
              onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value })}
              options={[
                { value: 'Sudah Dibayar', label: 'Sudah Dibayar (Lunas)' },
                { value: 'Belum Dibayar', label: 'Belum Dibayar (Menunggu)' },
              ]}
              required
            />

            <Input
              label="Jumlah Nominal Diterima (Rp)"
              type="number"
              value={paymentForm.amount}
              onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
              required
            />

            {paymentForm.status === 'Sudah Dibayar' && (
              <Input
                label="Tanggal & Waktu Pembayaran"
                type="datetime-local"
                value={paymentForm.recordedAt}
                onChange={(e) => setPaymentForm({ ...paymentForm, recordedAt: e.target.value })}
                required
              />
            )}

            <Textarea
              label="Catatan Pembayaran / Metode Transfer"
              value={paymentForm.note}
              onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })}
              placeholder="Contoh: Transfer BCA an Siti R, Tunai saat COD, dll."
              rows={2}
            />

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-cream-200">
              <Button variant="secondary" onClick={() => setEditingOrder(null)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Pembayaran
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
