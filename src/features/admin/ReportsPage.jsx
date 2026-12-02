import React, { useState } from 'react';
import { Printer, Filter, Calendar, FileText, Download, Cookie } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function ReportsPage() {
  const { orders, poPeriods } = useData();

  const [selectedPeriodId, setSelectedPeriodId] = useState(poPeriods[0]?.id || 'ALL');

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  // Filter orders by period
  const reportOrders = orders.filter((ord) => {
    if (selectedPeriodId === 'ALL') return true;
    return ord.periodId === selectedPeriodId;
  });

  const selectedPeriod = poPeriods.find((p) => p.id === selectedPeriodId);

  // Aggregated Metrics
  const totalRevenue = reportOrders.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalPaidRevenue = reportOrders
    .filter((o) => o.paymentStatus === 'Sudah Dibayar')
    .reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalTins = reportOrders.reduce(
    (acc, ord) => acc + ord.items.reduce((sum, it) => sum + it.quantity, 0),
    0
  );
  const paidCount = reportOrders.filter((o) => o.paymentStatus === 'Sudah Dibayar').length;
  const shippedCount = reportOrders.filter((o) => o.shipmentStatus === 'Sudah Dikirim').length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header (Hidden when printing) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa-950">Laporan Pesanan & Rekapitulasi PO</h2>
          <p className="text-xs sm:text-sm text-cocoa-700">
            Lihat rekap transaksi per periode PO dan cetak laporan resmi untuk arsip operasional.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handlePrint}
            variant="primary"
            leftIcon={<Printer className="w-4 h-4" />}
          >
            Cetak Laporan
          </Button>
        </div>
      </div>

      {/* Period Filter Selector (Hidden when printing) */}
      <Card padding="sm" className="no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-caramel-500" />
            <span className="text-xs font-bold text-cocoa-950 uppercase tracking-wider">
              Pilih Periode Pre-Order:
            </span>
          </div>

          <select
            value={selectedPeriodId}
            onChange={(e) => setSelectedPeriodId(e.target.value)}
            className="text-xs sm:text-sm py-2 px-3 rounded-input border border-cream-200 bg-white font-medium"
          >
            <option value="ALL">Semua Periode Transaksi</option>
            {poPeriods.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.status})
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* PRINT-ONLY HEADER */}
      <div className="hidden print-only mb-6 border-b-2 border-cocoa-950 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cocoa-800 text-white flex items-center justify-center font-bold">
              KC
            </div>
            <div>
              <h1 className="text-2xl font-bold text-cocoa-950">KEKEYS COOKIE</h1>
              <p className="text-xs text-cocoa-700">Laporan Rekapitulasi Transaksi Pre-Order (PO)</p>
            </div>
          </div>
          <div className="text-right text-xs text-cocoa-700">
            <p><strong>Dicetak pada:</strong> {new Date().toLocaleString('id-ID')}</p>
            <p><strong>Periode:</strong> {selectedPeriod ? selectedPeriod.name : 'Semua Periode'}</p>
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
        <Card className="p-4 bg-white border border-cream-200">
          <span className="text-[11px] font-semibold text-cocoa-700 uppercase block">Total Omset PO</span>
          <p className="text-lg sm:text-2xl font-extrabold text-cocoa-950 font-mono mt-1">
            {formatRupiah(totalRevenue)}
          </p>
          <span className="text-[11px] text-cocoa-700">Termasuk semua pesanan</span>
        </Card>

        <Card className="p-4 bg-white border border-cream-200">
          <span className="text-[11px] font-semibold text-cocoa-700 uppercase block">Pembayaran Diterima</span>
          <p className="text-lg sm:text-2xl font-extrabold text-status-success font-mono mt-1">
            {formatRupiah(totalPaidRevenue)}
          </p>
          <span className="text-[11px] text-status-success font-medium">
            {paidCount} dari {reportOrders.length} lunas
          </span>
        </Card>

        <Card className="p-4 bg-white border border-cream-200">
          <span className="text-[11px] font-semibold text-cocoa-700 uppercase block">Total Toples Cookies</span>
          <p className="text-lg sm:text-2xl font-extrabold text-caramel-600 font-mono mt-1">
            {totalTins} toples
          </p>
          <span className="text-[11px] text-cocoa-700">Volume produksi batch</span>
        </Card>

        <Card className="p-4 bg-white border border-cream-200">
          <span className="text-[11px] font-semibold text-cocoa-700 uppercase block">Pesanan Terkirim</span>
          <p className="text-lg sm:text-2xl font-extrabold text-status-info font-mono mt-1">
            {shippedCount} / {reportOrders.length}
          </p>
          <span className="text-[11px] text-cocoa-700">
            {reportOrders.length > 0
              ? `${Math.round((shippedCount / reportOrders.length) * 100)}% selesai kirim`
              : '0%'}
          </span>
        </Card>
      </div>

      {/* Main Report Table */}
      <Card padding="none" className="overflow-hidden print-container">
        <div className="p-4 bg-cream-50 border-b border-cream-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-cocoa-950">
            Rincian Pesanan {selectedPeriod ? `— ${selectedPeriod.name}` : ''} ({reportOrders.length} Transaksi)
          </h3>
          <span className="text-xs text-cocoa-700">
            Waktu cetak: {new Date().toLocaleDateString('id-ID')}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream-100 text-cocoa-800 uppercase font-semibold border-b border-cream-200">
              <tr>
                <th className="py-2.5 px-3">No. Pesanan</th>
                <th className="py-2.5 px-3">Tanggal</th>
                <th className="py-2.5 px-3">Nama Pemesan</th>
                <th className="py-2.5 px-3">Sumber</th>
                <th className="py-2.5 px-3">Item Pesanan</th>
                <th className="py-2.5 px-3">Pembayaran</th>
                <th className="py-2.5 px-3">Pengiriman</th>
                <th className="py-2.5 px-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 bg-white">
              {reportOrders.map((ord) => (
                <tr key={ord.id}>
                  <td className="py-3 px-3 font-mono font-bold text-cocoa-950">{ord.id}</td>
                  <td className="py-3 px-3 text-cocoa-700">
                    {new Date(ord.createdAt).toLocaleDateString('id-ID')}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-semibold text-cocoa-950">{ord.customer.name}</p>
                    <p className="text-[10px] text-cocoa-700">{ord.customer.phone}</p>
                  </td>
                  <td className="py-3 px-3">
                    <Badge variant={ord.source === 'WhatsApp' ? 'caramel' : 'info'} size="sm">
                      {ord.source}
                    </Badge>
                  </td>
                  <td className="py-3 px-3">
                    <ul className="space-y-0.5">
                      {ord.items.map((it, idx) => (
                        <li key={idx} className="text-[11px] text-cocoa-800">
                          {it.quantity}x {it.productName} ({it.variantLabel})
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-3 px-3">
                    <Badge
                      variant={ord.paymentStatus === 'Sudah Dibayar' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {ord.paymentStatus}
                    </Badge>
                  </td>
                  <td className="py-3 px-3">
                    <Badge
                      variant={ord.shipmentStatus === 'Sudah Dikirim' ? 'success' : 'neutral'}
                      size="sm"
                    >
                      {ord.shipmentStatus}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-cocoa-950">
                    {formatRupiah(ord.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-cream-100 font-extrabold text-cocoa-950 border-t-2 border-cream-300">
              <tr>
                <td colSpan="7" className="py-3 px-3 text-right">
                  TOTAL KESELURUHAN:
                </td>
                <td className="py-3 px-3 text-right text-sm font-mono">
                  {formatRupiah(totalRevenue)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* PRINT-ONLY SIGNATURE SECTION */}
        <div className="hidden print-only p-8 pt-16 flex justify-between text-xs text-cocoa-950">
          <div className="text-center">
            <p className="mb-16">Dibuat oleh,</p>
            <p className="font-bold underline">Admin Kekeys Cookie</p>
          </div>
          <div className="text-center">
            <p className="mb-16">Disetujui oleh,</p>
            <p className="font-bold underline">Owner Kekeys Cookie</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
