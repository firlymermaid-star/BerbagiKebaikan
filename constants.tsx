
import { Category, Campaign, PaymentMethod } from './types';

export const CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Wakaf Kemanusiaan Palestina',
    description: 'Penyaluran bantuan jangka panjang berupa fasilitas air bersih dan medis untuk saudara kita di Palestina melalui program wakaf.',
    image: 'https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80&w=800',
    target: 5000000000,
    current: 3250000000,
    category: Category.WAKAF,
    daysLeft: 12,
  },
  {
    id: '2',
    title: 'Santunan Maal Pemberdayaan Ekonomi',
    description: 'Santunan Anda disalurkan untuk modal usaha produktif bagi mustahik di seluruh Indonesia.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=800',
    target: 2000000000,
    current: 1850000000,
    category: Category.SANTUNAN,
    daysLeft: 45,
  },
  {
    id: '3',
    title: 'Sedekah Makan Gratis Santri Penghafal Quran',
    description: 'Pastikan asupan nutrisi terbaik bagi para pejuang Al-Quran di pelosok negeri.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    target: 500000000,
    current: 120000000,
    category: Category.SEDEKAH,
    daysLeft: 20,
  },
  {
    id: '4',
    title: "Program Tebar Qur'an ke Pelosok Negeri",
    description: "Wujudkan generasi Qur'ani dengan mewakafkan Mushaf Al-Qur'an untuk masjid dan pesantren di daerah terpencil.",
    image: 'https://images.unsplash.com/photo-1585036156171-3839efc22967?auto=format&fit=crop&q=80&w=800',
    target: 1500000000,
    current: 450000000,
    category: Category.TEBAR_QURAN,
    daysLeft: 60,
  }
];

export const PAYMENT_CATEGORIES = [
  {
    title: 'E-Wallet & QRIS',
    methods: [
      { id: PaymentMethod.QRIS, label: 'QRIS', icon: '✨' },
      { id: PaymentMethod.GOPAY, label: 'GoPay', icon: '⚡' },
      { id: PaymentMethod.DANA, label: 'DANA', icon: '💙' },
      { id: PaymentMethod.LINKAJA, label: 'LinkAja', icon: '❤️' },
    ]
  },
  {
    title: 'Virtual Account',
    methods: [
      { id: PaymentMethod.VA_BCA, label: 'BCA Virtual Account', icon: '🏦' },
      { id: PaymentMethod.VA_MANDIRI, label: 'Mandiri Virtual Account', icon: '🏦' },
      { id: PaymentMethod.VA_BNI, label: 'BNI Virtual Account', icon: '🏦' },
      { id: PaymentMethod.VA_BRI, label: 'BRI Virtual Account', icon: '🏦' },
      { id: PaymentMethod.VA_BSI, label: 'BSI Virtual Account', icon: '🏦' },
      { id: PaymentMethod.VA_CIMB, label: 'CIMB Niaga VA', icon: '🏦' },
      { id: PaymentMethod.VA_DANAMON, label: 'Danamon VA', icon: '🏦' },
    ]
  },
  {
    title: 'Transfer Bank (Verifikasi Manual)',
    methods: [
      { id: PaymentMethod.TRANSFER_BCA, label: 'Transfer BCA', icon: '💳' },
      { id: PaymentMethod.TRANSFER_MANDIRI, label: 'Transfer Mandiri', icon: '💳' },
      { id: PaymentMethod.TRANSFER_BRI, label: 'Transfer BRI', icon: '💳' },
    ]
  },
  {
    title: 'Lainnya',
    methods: [
      { id: PaymentMethod.CREDIT_CARD, label: 'Kartu Kredit', icon: '🎫' },
    ]
  }
];

export const SUGGESTED_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000];
