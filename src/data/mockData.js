// Data Mock Awal untuk Prototipe Kekeys Cookie
// Catatan: Seluruh data di bawah ini adalah DATA DUMMY untuk keperluan pengujian prototipe UI

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-001',
    name: 'Nastar Wisman Keju Spesial',
    description: 'Nastar lembut lumer dengan selai nanas asli homemade dan taburan keju cheddar gurih.',
    image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-1a', label: 'Toples 250 gr', price: 75000, stock: 25 },
      { id: 'var-1b', label: 'Toples 500 gr', price: 140000, stock: 15 },
    ],
  },
  {
    id: 'prod-002',
    name: 'Kastengel Edam Premium',
    description: 'Kue keju renyah menggunakan perpaduan keju Edam tua impor dan Gouda gurih aromatik.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-2a', label: 'Toples 250 gr', price: 85000, stock: 20 },
      { id: 'var-2b', label: 'Toples 500 gr', price: 160000, stock: 12 },
    ],
  },
  {
    id: 'prod-003',
    name: 'Putri Salju Mede Lembut',
    description: 'Cookies kacang mede panggang renyah berbalut gula dingin manis segar yang meleleh di mulut.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-3a', label: 'Toples 250 gr', price: 70000, stock: 30 },
      { id: 'var-3b', label: 'Toples 500 gr', price: 135000, stock: 18 },
    ],
  },
  {
    id: 'prod-004',
    name: 'Choco Cashew Crunch',
    description: 'Cookies cokelat premium Belgia dengan potongan kacang mede panggang gurih di setiap gigitan.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-4a', label: 'Toples 250 gr', price: 75000, stock: 22 },
      { id: 'var-4b', label: 'Toples 500 gr', price: 140000, stock: 10 },
    ],
  },
  {
    id: 'prod-005',
    name: 'Red Velvet White Chip',
    description: 'Kue red velvet modern dengan sentuhan cocoa murni dan choco chips putih manis lembut.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-5a', label: 'Toples 250 gr', price: 80000, stock: 18 },
      { id: 'var-5b', label: 'Toples 500 gr', price: 150000, stock: 8 },
    ],
  },
  {
    id: 'prod-006',
    name: 'Matcha Almond Shortbread',
    description: 'Cookies renyah aroma green tea Uji Kyoto asli berpadu dengan irisan almond panggang.',
    image: 'https://images.unsplash.com/photo-1548741487-18d363dc4469?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    variants: [
      { id: 'var-6a', label: 'Toples 250 gr', price: 80000, stock: 15 },
      { id: 'var-6b', label: 'Toples 500 gr', price: 150000, stock: 10 },
    ],
  },
];

export const INITIAL_PO_PERIODS = [
  {
    id: 'po-2026-11-b1',
    name: 'PO Batch Pertengahan November 2026',
    startDate: '2026-11-10T08:00',
    endDate: '2026-11-20T21:00',
    status: 'Terbuka', // 'Terbuka' | 'Ditutup'
    note: 'Pengiriman serentak dilakukan mulai 22 November 2026. Kuota terbatas.',
  },
  {
    id: 'po-2026-11-b0',
    name: 'PO Awal Bulan November 2026',
    startDate: '2026-11-01T08:00',
    endDate: '2026-11-06T20:00',
    status: 'Ditutup',
    note: 'Batch telah selesai diproduksi dan dikirimkan.',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-202611-001',
    createdAt: '2026-11-11T10:15:00',
    periodId: 'po-2026-11-b1',
    periodName: 'PO Batch Pertengahan November 2026',
    source: 'Online', // 'Online' | 'WhatsApp'
    customer: {
      name: 'Siti Rahmawati',
      phone: '081234567890',
      address: 'Jl. Melati No. 14, Tebet, Jakarta Selatan',
      notes: 'Mohon toples dibungkus bubble wrap ekstra.',
    },
    items: [
      {
        productId: 'prod-001',
        productName: 'Nastar Wisman Keju Spesial',
        variantId: 'var-1a',
        variantLabel: 'Toples 250 gr',
        price: 75000,
        quantity: 2,
        subtotal: 150000,
      },
      {
        productId: 'prod-002',
        productName: 'Kastengel Edam Premium',
        variantId: 'var-2b',
        variantLabel: 'Toples 500 gr',
        price: 160000,
        quantity: 1,
        subtotal: 160000,
      },
    ],
    totalAmount: 310000,
    paymentStatus: 'Sudah Dibayar', // 'Belum Dibayar' | 'Sudah Dibayar'
    paymentDetails: {
      recordedAt: '2026-11-11T11:00:00',
      amount: 310000,
      note: 'Transfer BCA an Siti R',
    },
    shipmentStatus: 'Belum Dikirim', // 'Belum Dikirim' | 'Sudah Dikirim'
    shipmentDetails: {
      courier: 'Paxel',
      shippedAt: null,
      trackingNumber: '',
      note: 'Jadwal kirim 22 Nov',
    },
  },
  {
    id: 'ORD-202611-002',
    createdAt: '2026-11-12T09:30:00',
    periodId: 'po-2026-11-b1',
    periodName: 'PO Batch Pertengahan November 2026',
    source: 'WhatsApp',
    customer: {
      name: 'Budi Santoso',
      phone: '085678912345',
      address: 'Cluster Cendana Blok B2 No. 8, Bintaro Jaya, Tangerang Selatan',
      notes: 'Pesan via WA Kak Keysha',
    },
    items: [
      {
        productId: 'prod-003',
        productName: 'Putri Salju Mede Lembut',
        variantId: 'var-3a',
        variantLabel: 'Toples 250 gr',
        price: 70000,
        quantity: 3,
        subtotal: 210000,
      },
    ],
    totalAmount: 210000,
    paymentStatus: 'Belum Dibayar',
    paymentDetails: {
      recordedAt: null,
      amount: 0,
      note: 'Menunggu konfirmasi transfer',
    },
    shipmentStatus: 'Belum Dikirim',
    shipmentDetails: {
      courier: 'GrabExpress',
      shippedAt: null,
      trackingNumber: '',
      note: '',
    },
  },
  {
    id: 'ORD-202611-003',
    createdAt: '2026-11-12T14:20:00',
    periodId: 'po-2026-11-b1',
    periodName: 'PO Batch Pertengahan November 2026',
    source: 'Online',
    customer: {
      name: 'Dewi Lestari',
      phone: '087811223344',
      address: 'Apartemen Kebagusan City Tower C Lt. 12, Pasar Minggu, Jakarta Selatan',
      notes: 'Kirim saat jam kerja kantor.',
    },
    items: [
      {
        productId: 'prod-004',
        productName: 'Choco Cashew Crunch',
        variantId: 'var-4b',
        variantLabel: 'Toples 500 gr',
        price: 140000,
        quantity: 1,
        subtotal: 140000,
      },
      {
        productId: 'prod-005',
        productName: 'Red Velvet White Chip',
        variantId: 'var-5a',
        variantLabel: 'Toples 250 gr',
        price: 80000,
        quantity: 1,
        subtotal: 80000,
      },
    ],
    totalAmount: 220000,
    paymentStatus: 'Sudah Dibayar',
    paymentDetails: {
      recordedAt: '2026-11-12T15:00:00',
      amount: 220000,
      note: 'QRIS BCA',
    },
    shipmentStatus: 'Sudah Dikirim',
    shipmentDetails: {
      courier: 'JNE YES',
      shippedAt: '2026-11-12T16:00:00',
      trackingNumber: 'JNE9872138910',
      note: 'Telah dipickup kurir',
    },
  },
];
