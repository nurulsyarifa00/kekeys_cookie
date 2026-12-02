import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Cookie, Check, X, AlertCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    isActive: true,
    variants: [
      { id: 'var-1', label: 'Toples 250 gr', price: 75000, stock: 20 },
      { id: 'var-2', label: 'Toples 500 gr', price: 140000, stock: 15 },
    ],
  });

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80',
      isActive: true,
      variants: [
        { id: 'var-1', label: 'Toples 250 gr', price: 75000, stock: 20 },
        { id: 'var-2', label: 'Toples 500 gr', price: 140000, stock: 15 },
      ],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      description: prod.description || '',
      image: prod.image || '',
      isActive: prod.isActive,
      variants: prod.variants.map((v) => ({ ...v })),
    });
    setIsModalOpen(true);
  };

  const handleVariantChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.variants];
      updated[index] = {
        ...updated[index],
        [field]: field === 'price' || field === 'stock' ? Number(value) : value,
      };
      return { ...prev, variants: updated };
    });
  };

  const handleAddVariantRow = () => {
    setFormData((prev) => ({
      ...prev,
      variants: [
        ...prev.variants,
        { id: `var-${Date.now()}`, label: 'Varian Baru', price: 80000, stock: 10 },
      ],
    }));
  };

  const handleRemoveVariantRow = (index) => {
    if (formData.variants.length <= 1) {
      showToast({ type: 'warning', message: 'Produk minimal harus memiliki satu varian ukuran.' });
      return;
    }
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast({ type: 'error', message: 'Nama produk cookies wajib diisi.' });
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      showToast({ type: 'success', message: `Produk ${formData.name} berhasil diperbarui.` });
    } else {
      addProduct(formData);
      showToast({ type: 'success', message: `Produk baru ${formData.name} berhasil ditambahkan.` });
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      const res = deleteProduct(deleteTargetId);
      showToast({
        type: res.softDeleted ? 'warning' : 'success',
        message: res.message,
      });
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Pengelolaan Produk & Stok</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Atur katalog cookies, varian ukuran toples, harga, dan ketersediaan stok PO.
          </p>
        </div>

        <Button onClick={handleOpenAdd} leftIcon={<Plus className="w-4 h-4" />}>
          Tambah Cookies Baru
        </Button>
      </div>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
              <tr>
                <th className="py-3 px-4">Produk</th>
                <th className="py-3 px-4">Varian & Stok</th>
                <th className="py-3 px-4">Rentang Harga</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {products.map((prod) => {
                const prices = prod.variants.map((v) => v.price);
                const minPrice = Math.min(...prices);
                const maxPrice = Math.max(...prices);
                const totalStock = prod.variants.reduce((a, b) => a + b.stock, 0);

                return (
                  <tr key={prod.id} className="hover:bg-cream-50/70 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-12 h-12 rounded-input object-cover border border-cream-200 shrink-0"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80';
                          }}
                        />
                        <div>
                          <p className="font-bold text-cocoa-950">{prod.name}</p>
                          <p className="text-xs text-cocoa-700 line-clamp-1 max-w-xs">{prod.description}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        {prod.variants.map((v) => (
                          <div key={v.id} className="flex items-center gap-2 text-xs">
                            <span className="font-medium text-cocoa-950">{v.label}:</span>
                            <Badge variant={v.stock > 0 ? 'neutral' : 'danger'} size="sm">
                              {v.stock} toples
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-4 font-semibold text-cocoa-950">
                      {minPrice === maxPrice
                        ? formatRupiah(minPrice)
                        : `${formatRupiah(minPrice)} – ${formatRupiah(maxPrice)}`}
                    </td>

                    <td className="py-4 px-4">
                      <Badge variant={prod.isActive ? 'success' : 'neutral'} dot size="sm">
                        {prod.isActive ? 'Aktif di Katalog' : 'Diarsipkan'}
                      </Badge>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(prod)}
                          className="p-1.5 text-cocoa-700 hover:text-cocoa-950 hover:bg-cream-100 rounded-input transition-colors"
                          title="Edit Produk"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTargetId(prod.id)}
                          className="p-1.5 text-status-danger hover:bg-status-danger/10 rounded-input transition-colors"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Add / Edit Product */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Ubah Informasi Cookies' : 'Tambah Cookies Baru'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveProduct} className="space-y-4">
          <Input
            label="Nama Cookies"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Contoh: Nastar Wisman Keju Spesial"
            required
          />

          <Textarea
            label="Deskripsi Cookies"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Keterangan bahan, rasa, dan karakteristik kue..."
            rows={2}
          />

          <Input
            label="URL Foto Produk"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            placeholder="https://..."
            helperText="Masukkan tautan gambar produk. Gambar memiliki fallback otomatis bila gagal dimuat."
          />

          {/* Varian & Stok Section */}
          <div className="pt-2 border-t border-cream-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-cocoa-950 uppercase tracking-wider">
                Varian Ukuran, Harga & Stok
              </label>
              <button
                type="button"
                onClick={handleAddVariantRow}
                className="text-xs font-semibold text-caramel-600 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Varian Ukuran</span>
              </button>
            </div>

            <div className="space-y-2">
              {formData.variants.map((v, idx) => (
                <div key={v.id || idx} className="grid grid-cols-12 gap-2 items-center bg-cream-50 p-2.5 rounded-input border border-cream-200">
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={v.label}
                      onChange={(e) => handleVariantChange(idx, 'label', e.target.value)}
                      placeholder="Label ukuran (cth: Toples 250 gr)"
                      className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white"
                      required
                    />
                  </div>
                  <div className="col-span-4">
                    <input
                      type="number"
                      value={v.price}
                      onChange={(e) => handleVariantChange(idx, 'price', e.target.value)}
                      placeholder="Harga (Rp)"
                      className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white"
                      required
                      min="0"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="number"
                      value={v.stock}
                      onChange={(e) => handleVariantChange(idx, 'stock', e.target.value)}
                      placeholder="Stok"
                      className="w-full text-xs p-2 rounded-input border border-cream-200 bg-white"
                      required
                      min="0"
                    />
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemoveVariantRow(idx)}
                      className="p-1 text-cocoa-700/60 hover:text-status-danger"
                      aria-label="Hapus varian"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-cream-200">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan Produk
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Hapus / Arsipkan Produk"
        message="Jika produk sudah memiliki histori transaksi pesanan, produk akan dinonaktifkan (diarsipkan) secara aman tanpa merusak riwayat transaksi."
        confirmText="Hapus Produk"
      />
    </div>
  );
}
