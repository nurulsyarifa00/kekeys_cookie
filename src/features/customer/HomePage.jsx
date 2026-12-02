import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Calendar, ArrowRight, Sparkles, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function HomePage() {
  const { products, activePeriod } = useData();

  // Preview 3 active products
  const previewProducts = products.filter((p) => p.isActive).slice(0, 3);

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-16 py-8 sm:py-12">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-card bg-gradient-to-br from-cream-100 via-white to-cream-100 border border-cream-200 p-8 sm:p-14 shadow-soft">
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-200/60 text-cocoa-800 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-caramel-500" />
            <span>Kue Kering Homemade Premium Kekeys</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-cocoa-950 tracking-tight leading-tight">
            Kehangatan Cookies Pilihan Untuk Momen Istimewa.
          </h1>

          <p className="text-sm sm:text-base text-cocoa-700 leading-relaxed">
            Dibuat secara berkala dengan sistem Pre-Order (PO) untuk menjamin rasa segar, mentega harum lumer, dan tekstur renyah terbaik langsung dari oven kami.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/katalog">
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Lihat Katalog Cookies
              </Button>
            </Link>
            <Link to="/pesan">
              <Button size="lg" variant="secondary" leftIcon={<ShoppingBag className="w-4 h-4 text-caramel-500" />}>
                Pesan Langsung
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-caramel-500/10 pointer-events-none blur-2xl" />
      </section>

      {/* 2. PO Status Panel */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-caramel-500" />
            <span>Informasi Periode Pre-Order (PO)</span>
          </h2>
        </div>

        <Card variant={activePeriod ? 'cream' : 'white'} padding="normal" className="border-cream-200">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge variant={activePeriod ? 'success' : 'danger'} dot size="lg">
                  {activePeriod ? 'PO Sedang Dibuka' : 'PO Saat Ini Ditutup'}
                </Badge>
                {activePeriod && (
                  <span className="text-xs font-semibold text-cocoa-700">
                    {activePeriod.name}
                  </span>
                )}
              </div>

              {activePeriod ? (
                <div className="text-sm text-cocoa-800 space-y-1">
                  <p>
                    <strong className="text-cocoa-950">Jadwal Pemesanan:</strong>{' '}
                    {new Date(activePeriod.startDate).toLocaleDateString('id-ID', { dateStyle: 'long' })}{' '}
                    s.d.{' '}
                    {new Date(activePeriod.endDate).toLocaleDateString('id-ID', { dateStyle: 'long' })}
                  </p>
                  <p className="text-xs text-cocoa-700">{activePeriod.note}</p>
                </div>
              ) : (
                <p className="text-sm text-cocoa-700">
                  Saat ini dapur kami sedang menyelesaikan produksi batch sebelumnya. Silakan nantikan pengumuman jadwal PO batch berikutnya melalui halaman ini.
                </p>
              )}
            </div>

            {activePeriod && (
              <Link to="/pesan" className="shrink-0">
                <Button variant="primary">
                  Isi Formulir Pemesanan
                </Button>
              </Link>
            )}
          </div>
        </Card>
      </section>

      {/* 3. Featured Cookies Preview */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Cookies Favorit Kami</h2>
            <p className="text-xs sm:text-sm text-cocoa-700">Pilihan cookies paling digemari pelanggan Kekeys</p>
          </div>
          <Link to="/katalog" className="text-sm font-semibold text-caramel-600 hover:text-cocoa-950 flex items-center gap-1 transition-colors">
            <span>Lihat Semua Produk</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewProducts.map((prod) => {
            const minPrice = Math.min(...prod.variants.map((v) => v.price));
            return (
              <Card key={prod.id} hover padding="none" className="overflow-hidden flex flex-col">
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
                    <Badge variant="caramel" size="sm">
                      {prod.variants.length} Pilihan Ukuran
                    </Badge>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-bold text-base text-cocoa-950">{prod.name}</h3>
                    <p className="text-xs text-cocoa-700 mt-1 line-clamp-2">{prod.description}</p>
                  </div>

                  <div className="pt-3 border-t border-cream-200 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-cocoa-700 block">Mulai dari</span>
                      <span className="text-sm font-bold text-cocoa-950">{formatRupiah(minPrice)}</span>
                    </div>
                    <Link to="/katalog">
                      <Button size="sm" variant="secondary">
                        Detail
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Why Kekeys Cookie */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <Card variant="cream" className="text-center p-6 space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-white flex items-center justify-center text-caramel-500 shadow-sm">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-cocoa-950 text-sm">Bahan Premium & Halal</h4>
          <p className="text-xs text-cocoa-700">
            Menggunakan mentega Wisman asli, keju Edam tua, dan bahan higienis tanpa pengawet.
          </p>
        </Card>

        <Card variant="cream" className="text-center p-6 space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-white flex items-center justify-center text-caramel-500 shadow-sm">
            <Cookie className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-cocoa-950 text-sm">Fresh From The Oven</h4>
          <p className="text-xs text-cocoa-700">
            Hanya dipanggang mendekati tanggal pengiriman agar aroma butter dan kerenyahannya maksimal.
          </p>
        </Card>

        <Card variant="cream" className="text-center p-6 space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-white flex items-center justify-center text-caramel-500 shadow-sm">
            <Calendar className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-cocoa-950 text-sm">Jadwal PO Teratur</h4>
          <p className="text-xs text-cocoa-700">
            Sistem kuota terkontrol menjamin kualitas rasa di setiap toples tetap konsisten.
          </p>
        </Card>
      </section>
    </div>
  );
}
