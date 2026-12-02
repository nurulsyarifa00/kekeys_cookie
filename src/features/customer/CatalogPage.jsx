import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShoppingBag, Check, Plus, AlertCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

export default function CatalogPage() {
  const { products, activePeriod, addToCart } = useData();
  const { showToast } = useToast();

  // Selected variant per product: { [productId]: variantId }
  const [selectedVariants, setSelectedVariants] = useState({});

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const activeProducts = products.filter((p) => p.isActive);

  const handleSelectVariant = (productId, variantId) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const handleAddToCart = (product) => {
    if (!activePeriod) {
      showToast({
        type: 'warning',
        title: 'PO Ditutup',
        message: 'Mohon maaf, pemesanan cookies saat ini belum dibuka.',
      });
      return;
    }

    const currentVariantId = selectedVariants[product.id] || product.variants[0]?.id;
    const variant = product.variants.find((v) => v.id === currentVariantId);

    if (!variant) return;

    if (variant.stock <= 0) {
      showToast({
        type: 'error',
        title: 'Stok Habis',
        message: `Varian ${variant.label} untuk produk ini telah habis.`,
      });
      return;
    }

    addToCart(product, variant, 1);
    showToast({
      type: 'success',
      title: 'Ditambahkan ke Pesanan',
      message: `${product.name} (${variant.label}) berhasil dimasukkan ke daftar pesanan.`,
    });
  };

  return (
    <div className="space-y-8 py-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-cream-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-cocoa-950">Katalog Cookies Kekeys</h1>
          <p className="text-xs sm:text-sm text-cocoa-700 mt-1">
            Pilih varian ukuran dan tambahkan ke pesanan Anda selama periode PO berlangsung.
          </p>
        </div>

        {activePeriod ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-100 border border-cream-200 text-xs font-semibold text-cocoa-800 self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-status-success" />
            <span>{activePeriod.name}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-100 border border-cream-200 text-xs font-semibold text-status-danger self-start md:self-auto">
            <AlertCircle className="w-4 h-4 text-status-danger" />
            <span>Pemesanan Sedang Ditutup</span>
          </div>
        )}
      </div>

      {/* Catalog Grid */}
      {activeProducts.length === 0 ? (
        <EmptyState
          icon={Cookie}
          title="Katalog Sedang Kosong"
          description="Belum ada produk cookies yang aktif untuk ditampilkan saat ini."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProducts.map((prod) => {
            const currentVariantId = selectedVariants[prod.id] || prod.variants[0]?.id;
            const currentVariant = prod.variants.find((v) => v.id === currentVariantId) || prod.variants[0];

            return (
              <Card key={prod.id} padding="none" hover className="overflow-hidden flex flex-col justify-between">
                <div>
                  {/* Product Image */}
                  <div className="w-full aspect-[4/3] bg-cream-100 overflow-hidden relative">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-3 right-3">
                      {currentVariant?.stock > 0 ? (
                        <Badge variant="success" size="sm">
                          Stok: {currentVariant.stock}
                        </Badge>
                      ) : (
                        <Badge variant="danger" size="sm">
                          Habis
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="font-bold text-base text-cocoa-950">{prod.name}</h3>
                      <p className="text-xs text-cocoa-700 mt-1 line-clamp-2 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    {/* Variant Selector Pills */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-cocoa-800 uppercase tracking-wider block">
                        Pilih Ukuran Toples:
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {prod.variants.map((v) => {
                          const isSelected = v.id === currentVariantId;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => handleSelectVariant(prod.id, v.id)}
                              className={`p-2 rounded-input text-left text-xs transition-all border ${
                                isSelected
                                  ? 'border-cocoa-800 bg-cream-100/70 font-bold text-cocoa-950 ring-1 ring-cocoa-800'
                                  : 'border-cream-200 bg-white text-cocoa-700 hover:border-caramel-500/50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span>{v.label}</span>
                                {isSelected && <Check className="w-3.5 h-3.5 text-cocoa-800" />}
                              </div>
                              <span className="text-[11px] text-caramel-600 block mt-0.5">
                                {formatRupiah(v.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-5 pt-3 border-t border-cream-200 bg-cream-50/50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-cocoa-700 uppercase tracking-wider block">Harga Varian</span>
                    <span className="text-base font-extrabold text-cocoa-950">
                      {formatRupiah(currentVariant ? currentVariant.price : 0)}
                    </span>
                  </div>

                  <Button
                    size="sm"
                    variant={currentVariant?.stock > 0 && activePeriod ? 'primary' : 'secondary'}
                    disabled={!activePeriod || !currentVariant || currentVariant.stock <= 0}
                    onClick={() => handleAddToCart(prod)}
                    leftIcon={<Plus className="w-4 h-4" />}
                  >
                    + Pesan
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Floating CTA to Checkout if cart has items */}
      <div className="sticky bottom-4 z-20 flex justify-center no-print">
        <Link to="/pesan">
          <Button size="lg" className="shadow-elevated px-8" rightIcon={<ShoppingBag className="w-5 h-5 text-caramel-500" />}>
            Buka Formulir Pemesanan
          </Button>
        </Link>
      </div>
    </div>
  );
}
