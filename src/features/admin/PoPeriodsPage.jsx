import React, { useState } from 'react';
import { Plus, Calendar, Edit2, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';

export default function PoPeriodsPage() {
  const { poPeriods, addPoPeriod, updatePoPeriod, deletePoPeriod } = useData();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPeriod, setEditingPeriod] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    status: 'Terbuka',
    note: '',
  });

  const handleOpenAdd = () => {
    setEditingPeriod(null);
    const now = new Date();
    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const toInputString = (d) => d.toISOString().slice(0, 16);

    setFormData({
      name: '',
      startDate: toInputString(now),
      endDate: toInputString(nextWeek),
      status: 'Terbuka',
      note: 'Pengiriman serentak dilakukan 2 hari setelah PO ditutup.',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (period) => {
    setEditingPeriod(period);
    setFormData({
      name: period.name,
      startDate: period.startDate,
      endDate: period.endDate,
      status: period.status,
      note: period.note || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showToast({ type: 'error', message: 'Nama periode PO wajib diisi.' });
      return;
    }

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      showToast({
        type: 'error',
        message: 'Waktu penutupan PO harus lebih lambat dari waktu pembukaan.',
      });
      return;
    }

    if (editingPeriod) {
      updatePoPeriod(editingPeriod.id, formData);
      showToast({ type: 'success', message: 'Periode PO berhasil diperbarui.' });
    } else {
      addPoPeriod(formData);
      showToast({ type: 'success', message: 'Periode PO baru berhasil dibuat.' });
    }
    setIsModalOpen(false);
  };

  const handleToggleStatus = (period) => {
    const nextStatus = period.status === 'Terbuka' ? 'Ditutup' : 'Terbuka';
    updatePoPeriod(period.id, { status: nextStatus });
    showToast({
      type: 'info',
      message: `Status periode "${period.name}" diubah menjadi ${nextStatus}.`,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      deletePoPeriod(deleteTargetId);
      showToast({ type: 'success', message: 'Periode PO berhasil dihapus.' });
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Pengelolaan Periode Pre-Order (PO)</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Atur jadwal pembukaan, penutupan, dan catatan pengiriman untuk setiap batch PO.
          </p>
        </div>

        <Button onClick={handleOpenAdd} leftIcon={<Plus className="w-4 h-4" />}>
          Buka Jadwal PO Baru
        </Button>
      </div>

      {/* List / Cards of PO Periods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {poPeriods.map((period) => {
          const isClosed = period.status === 'Ditutup';

          return (
            <Card
              key={period.id}
              variant={period.status === 'Terbuka' ? 'white' : 'cream'}
              className="space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-base text-cocoa-950">{period.name}</h3>
                    <p className="text-xs text-cocoa-700 mt-0.5">{period.note}</p>
                  </div>
                  <Badge variant={period.status === 'Terbuka' ? 'success' : 'neutral'} dot size="md">
                    {period.status}
                  </Badge>
                </div>

                <div className="p-3 bg-cream-50 rounded-input border border-cream-200 text-xs space-y-1.5 text-cocoa-800">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-caramel-500 shrink-0" />
                    <span>
                      <strong>Buka:</strong> {new Date(period.startDate).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-status-danger shrink-0" />
                    <span>
                      <strong>Tutup:</strong> {new Date(period.endDate).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-cream-200 flex items-center justify-between">
                <Button
                  size="sm"
                  variant={period.status === 'Terbuka' ? 'outline' : 'primary'}
                  onClick={() => handleToggleStatus(period)}
                >
                  {period.status === 'Terbuka' ? 'Tutup Periode Ini' : 'Aktifkan / Buka'}
                </Button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(period)}
                    className="p-1.5 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input transition-colors"
                    title="Ubah Periode"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(period.id)}
                    className="p-1.5 text-status-danger hover:bg-status-danger/10 rounded-input transition-colors"
                    title="Hapus Periode"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Modal Add / Edit PO Period */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPeriod ? 'Ubah Periode Pre-Order' : 'Buka Periode Pre-Order Baru'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Nama / Judul Periode PO"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Contoh: PO Batch Akhir November 2026"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Waktu Pembukaan"
              type="datetime-local"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />
            <Input
              label="Waktu Penutupan"
              type="datetime-local"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
            />
          </div>

          <Select
            label="Status Periode"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'Terbuka', label: 'Terbuka (Menerima Pesanan)' },
              { value: 'Ditutup', label: 'Ditutup (Pemesanan Dikunci)' },
            ]}
          />

          <Textarea
            label="Catatan Pengiriman & Instruksi"
            value={formData.note}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            placeholder="Keterangan pengiriman serentak atau batas kuota..."
            rows={2}
          />

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-cream-200">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan Periode PO
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Hapus Periode PO"
        message="Apakah Anda yakin ingin menghapus data periode PO ini?"
      />
    </div>
  );
}
