import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, CreditCard, Truck, Calendar, ArrowUpRight, Plus, Cookie } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function DashboardPage() {
  const { orders, activePeriod, products } = useData();

  // 3 Primary KPIs specified in PRD (A-02)
  const totalOrdersCount = orders.length;
  const unpaidOrdersCount = orders.filter((o) => o.paymentStatus === 'Belum Dibayar').length;
  const unshippedOrdersCount = orders.filter((o) => o.shipmentStatus === 'Belum Dikirim').length;

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  // Recent 5 orders
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Active PO Banner */}
      <Card variant="cream" padding="normal" className="border-cream-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant={activePeriod ? 'success' : 'danger'} dot size="md">
                {activePeriod ? 'Periode PO Sedang Terbuka' : 'Tidak Ada PO Aktif'}
              </Badge>
              {activePeriod && (
                <span className="text-xs font-bold text-cocoa-950">{activePeriod.name}</span>
              )}
            </div>
            <p className="text-xs text-cocoa-700">
              {activePeriod
                ? `Batas akhir pemesanan: ${new Date(activePeriod.endDate).toLocaleString('id-ID')}. Kuota dipantau secara real-time.`
                : 'Pemesanan pelanggan ditutup. Buka periode baru di menu Periode PO.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link to="/admin/periode-po">
              <Button size="sm" variant="secondary" leftIcon={<Calendar className="w-4 h-4 text-caramel-500" />}>
                Kelola Periode PO
              </Button>
            </Link>
            <Link to="/admin/pesanan">
              <Button size="sm" variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
                Input Pesanan WA
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* 3 Core KPI Cards (PRD A-02) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI 1: Total Pesanan */}
        <Card className="p-6 space-y-3 relative overflow-hidden" hover>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-cocoa-700 uppercase tracking-wider">
              Total Pesanan
            </span>
            <div className="w-10 h-10 rounded-input bg-cream-100 flex items-center justify-center text-cocoa-800">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-cocoa-950 font-mono">
              {totalOrdersCount}
            </span>
            <span className="text-xs text-cocoa-700">transaksi</span>
          </div>
          <Link
            to="/admin/pesanan"
            className="inline-flex items-center gap-1 text-xs font-semibold text-caramel-600 hover:text-cocoa-950 pt-2 border-t border-cream-200 w-full"
          >
            <span>Lihat semua pesanan</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* KPI 2: Belum Dibayar */}
        <Card className="p-6 space-y-3 relative overflow-hidden" hover>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-cocoa-700 uppercase tracking-wider">
              Belum Dibayar
            </span>
            <div className="w-10 h-10 rounded-input bg-[#FEF6E7] flex items-center justify-center text-[#B7791F]">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#B7791F] font-mono">
              {unpaidOrdersCount}
            </span>
            <span className="text-xs text-cocoa-700">perlu konfirmasi</span>
          </div>
          <Link
            to="/admin/pembayaran"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B7791F] hover:text-cocoa-950 pt-2 border-t border-cream-200 w-full"
          >
            <span>Kelola pembayaran</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* KPI 3: Belum Dikirim */}
        <Card className="p-6 space-y-3 relative overflow-hidden" hover>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-cocoa-700 uppercase tracking-wider">
              Belum Dikirim
            </span>
            <div className="w-10 h-10 rounded-input bg-[#EEF4F8] flex items-center justify-center text-[#426B8A]">
              <Truck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#426B8A] font-mono">
              {unshippedOrdersCount}
            </span>
            <span className="text-xs text-cocoa-700">menunggu kurir</span>
          </div>
          <Link
            to="/admin/pengiriman"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#426B8A] hover:text-cocoa-950 pt-2 border-t border-cream-200 w-full"
          >
            <span>Kelola pengiriman</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      </div>

      {/* Recent Orders Overview */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-cocoa-950">Pesanan Terbaru</h2>
            <p className="text-xs text-cocoa-700">Aktivitas transaksi pre-order terakhir yang masuk ke sistem.</p>
          </div>
          <Link to="/admin/pesanan">
            <Button size="sm" variant="secondary">
              Buka Modul Pesanan
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
              <tr>
                <th className="py-3 px-4">No. Pesanan</th>
                <th className="py-3 px-4">Pemesan</th>
                <th className="py-3 px-4">Sumber</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Pembayaran</th>
                <th className="py-3 px-4">Pengiriman</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-cream-50/60 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-cocoa-950">{ord.id}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-cocoa-950">{ord.customer.name}</p>
                    <p className="text-[11px] text-cocoa-700">{ord.customer.phone}</p>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={ord.source === 'WhatsApp' ? 'caramel' : 'info'} size="sm">
                      {ord.source}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 font-bold text-cocoa-950">{formatRupiah(ord.totalAmount)}</td>
                  <td className="py-3 px-4">
                    <Badge variant={ord.paymentStatus === 'Sudah Dibayar' ? 'success' : 'warning'} size="sm">
                      {ord.paymentStatus}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={ord.shipmentStatus === 'Sudah Dikirim' ? 'success' : 'neutral'} size="sm">
                      {ord.shipmentStatus}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
