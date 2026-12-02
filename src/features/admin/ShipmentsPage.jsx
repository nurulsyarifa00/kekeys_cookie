import React, { useState } from 'react';
import { Truck, CheckCircle2, Clock, Search, Edit3, MapPin, PackageCheck } from 'lucide-react';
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

export default function ShipmentsPage() {
  const { orders, updateShipment, poPeriods } = useData();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPeriod, setFilterPeriod] = useState('ALL');

  // Modal shipment
  const [editingOrder, setEditingOrder] = useState(null);
  const [shipmentForm, setShipmentForm] = useState({
    status: 'Sudah Dikirim',
    courier: 'Paxel',
    trackingNumber: '',
    note: '',
    shippedAt: '',
  });

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || ord.shipmentStatus === filterStatus;
    const matchesPeriod = filterPeriod === 'ALL' || ord.periodId === filterPeriod;
    return matchesSearch && matchesStatus && matchesPeriod;
  });

  const handleOpenShipmentModal = (order) => {
    setEditingOrder(order);
    setShipmentForm({
      status: order.shipmentStatus || 'Sudah Dikirim',
      courier: order.shipmentDetails?.courier || 'Paxel',
      trackingNumber: order.shipmentDetails?.trackingNumber || '',
      note: order.shipmentDetails?.note || '',
      shippedAt:
        order.shipmentDetails?.shippedAt || new Date().toISOString().slice(0, 16),
    });
  };

  const handleSaveShipment = (e) => {
    e.preventDefault();
    if (!editingOrder) return;

    updateShipment(editingOrder.id, {
      status: shipmentForm.status,
      courier: shipmentForm.courier.trim(),
      trackingNumber: shipmentForm.trackingNumber.trim(),
      note: shipmentForm.note.trim(),
      shippedAt: shipmentForm.status === 'Sudah Dikirim' ? shipmentForm.shippedAt : null,
    });

    showToast({
      type: 'success',
      title: 'Status Pengiriman Diperbarui',
      message: `Status pesanan ${editingOrder.id} berhasil diubah menjadi "${shipmentForm.status}".`,
    });

    setEditingOrder(null);
  };

  const totalShipped = orders.filter((o) => o.shipmentStatus === 'Sudah Dikirim').length;
  const totalUnshipped = orders.filter((o) => o.shipmentStatus === 'Belum Dikirim').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Pengelolaan Pengiriman</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Perbarui status kurir, nomor resi pengiriman, dan jadwal pickup cookies.
          </p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-4 bg-white border border-cream-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-cocoa-700 uppercase">Sudah Dikirim</span>
            <p className="text-xl sm:text-2xl font-extrabold text-status-success font-mono">
              {totalShipped} pesanan
            </p>
            <p className="text-[11px] text-cocoa-700">Telah dipickup kurir atau diterima pelanggan</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-status-success/10 text-status-success flex items-center justify-center">
            <PackageCheck className="w-6 h-6" />
          </div>
        </Card>

        <Card className="p-4 bg-white border border-cream-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-cocoa-700 uppercase">Belum Dikirim</span>
            <p className="text-xl sm:text-2xl font-extrabold text-status-info font-mono">
              {totalUnshipped} pesanan
            </p>
            <p className="text-[11px] text-cocoa-700">Dalam antrean packing atau proses produksi</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-status-info/10 text-status-info flex items-center justify-center">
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
              placeholder="Cari no. pesanan, nama, atau alamat..."
              className="w-full text-xs py-2 pl-9 pr-3 rounded-input border border-cream-200 bg-white"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs py-2 px-3 rounded-input border border-cream-200 bg-white"
          >
            <option value="ALL">Semua Status Pengiriman</option>
            <option value="Belum Dikirim">Belum Dikirim</option>
            <option value="Sudah Dikirim">Sudah Dikirim</option>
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
            title="Tidak Ada Data Pengiriman"
            description="Tidak ada pesanan yang sesuai dengan filter pencarian."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
                <tr>
                  <th className="py-3 px-4">No. Pesanan</th>
                  <th className="py-3 px-4">Tujuan & Pemesan</th>
                  <th className="py-3 px-4">Status Pengiriman</th>
                  <th className="py-3 px-4">Ekspedisi / Kurir</th>
                  <th className="py-3 px-4">Nomor Resi / Waktu</th>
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

                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="font-semibold text-cocoa-950">{ord.customer.name}</p>
                      <p className="text-xs text-cocoa-700 line-clamp-1">{ord.customer.address}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge
                        variant={ord.shipmentStatus === 'Sudah Dikirim' ? 'success' : 'neutral'}
                        dot
                        size="md"
                      >
                        {ord.shipmentStatus}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 text-xs font-medium text-cocoa-950">
                      {ord.shipmentDetails?.courier || <span className="text-cocoa-700/60 italic">-</span>}
                    </td>

                    <td className="py-3.5 px-4 text-xs text-cocoa-700">
                      {ord.shipmentDetails?.trackingNumber ? (
                        <div>
                          <p className="font-mono font-semibold text-cocoa-950">
                            {ord.shipmentDetails.trackingNumber}
                          </p>
                          {ord.shipmentDetails?.shippedAt && (
                            <p className="text-[11px] text-cocoa-700">
                              {new Date(ord.shipmentDetails.shippedAt).toLocaleString('id-ID')}
                            </p>
                          )}
                        </div>
                      ) : ord.shipmentDetails?.note ? (
                        <span>{ord.shipmentDetails.note}</span>
                      ) : (
                        <span className="text-cocoa-700/60 italic">Belum ada info</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Button
                        size="sm"
                        variant={ord.shipmentStatus === 'Sudah Dikirim' ? 'secondary' : 'primary'}
                        onClick={() => handleOpenShipmentModal(ord)}
                        leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                      >
                        Ubah Pengiriman
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Modal Update Shipment */}
      <Modal
        isOpen={!!editingOrder}
        onClose={() => setEditingOrder(null)}
        title={editingOrder ? `Update Pengiriman: ${editingOrder.id}` : ''}
        maxWidth="max-w-md"
      >
        {editingOrder && (
          <form onSubmit={handleSaveShipment} className="space-y-4">
            <div className="p-3 bg-cream-50 rounded-input border border-cream-200 text-xs space-y-1">
              <p><strong>Penerima:</strong> {editingOrder.customer.name} ({editingOrder.customer.phone})</p>
              <p><strong>Alamat:</strong> {editingOrder.customer.address}</p>
            </div>

            <Select
              label="Status Pengiriman"
              value={shipmentForm.status}
              onChange={(e) => setShipmentForm({ ...shipmentForm, status: e.target.value })}
              options={[
                { value: 'Sudah Dikirim', label: 'Sudah Dikirim' },
                { value: 'Belum Dikirim', label: 'Belum Dikirim (Proses Packing)' },
              ]}
              required
            />

            <Select
              label="Pilihan Kurir / Ekspedisi"
              value={shipmentForm.courier}
              onChange={(e) => setShipmentForm({ ...shipmentForm, courier: e.target.value })}
              options={[
                { value: 'Paxel', label: 'Paxel (Sameday/Nextday Khusus Makanan)' },
                { value: 'JNE YES', label: 'JNE YES' },
                { value: 'J&T Express', label: 'J&T Express' },
                { value: 'GrabExpress', label: 'GrabExpress Instant / Sameday' },
                { value: 'GoSend', label: 'GoSend Instant / Sameday' },
                { value: 'Ambil Sendiri', label: 'Ambil Sendiri di Dapur Kekeys' },
              ]}
              required
            />

            <Input
              label="Nomor Resi / Bukti Pengiriman"
              value={shipmentForm.trackingNumber}
              onChange={(e) => setShipmentForm({ ...shipmentForm, trackingNumber: e.target.value })}
              placeholder="Contoh: PXL891230182 atau Nomor Order Grab"
            />

            {shipmentForm.status === 'Sudah Dikirim' && (
              <Input
                label="Tanggal & Waktu Pengiriman"
                type="datetime-local"
                value={shipmentForm.shippedAt}
                onChange={(e) => setShipmentForm({ ...shipmentForm, shippedAt: e.target.value })}
                required
              />
            )}

            <Textarea
              label="Catatan Pengiriman Khusus"
              value={shipmentForm.note}
              onChange={(e) => setShipmentForm({ ...shipmentForm, note: e.target.value })}
              placeholder="Catatan penyerahan paket..."
              rows={2}
            />

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-cream-200">
              <Button variant="secondary" onClick={() => setEditingOrder(null)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Informasi Pengiriman
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
