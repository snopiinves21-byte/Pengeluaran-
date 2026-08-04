import { Category } from '../types';

export const INCOME_CATEGORIES: Category[] = [
  { id: 'gaji', name: 'Gaji Utama', type: 'pemasukan', iconName: 'Briefcase', color: 'emerald' },
  { id: 'bonus', name: 'Bonus & Tunjangan', type: 'pemasukan', iconName: 'Gift', color: 'teal' },
  { id: 'bisnis', name: 'Sampingan / Bisnis', type: 'pemasukan', iconName: 'TrendingUp', color: 'green' },
  { id: 'investasi', name: 'Hasil Investasi', type: 'pemasukan', iconName: 'PiggyBank', color: 'cyan' },
  { id: 'penjualan', name: 'Penjualan Barang', type: 'pemasukan', iconName: 'ShoppingBag', color: 'lime' },
  { id: 'pemasukan_lain', name: 'Pemasukan Lainnya', type: 'pemasukan', iconName: 'PlusCircle', color: 'gray' },
];

export const EXPENSE_CATEGORIES: Category[] = [
  { id: 'makanan', name: 'Makanan & Minuman', type: 'pengeluaran', iconName: 'Utensils', color: 'rose' },
  { id: 'transportasi', name: 'Transportasi & Bensin', type: 'pengeluaran', iconName: 'Car', color: 'amber' },
  { id: 'belanja', name: 'Belanja Harian & Rumah', type: 'pengeluaran', iconName: 'ShoppingCart', color: 'orange' },
  { id: 'tagihan', name: 'Tagihan & Utilitas', type: 'pengeluaran', iconName: 'Receipt', color: 'red' },
  { id: 'hiburan', name: 'Hiburan & Rekreasi', type: 'pengeluaran', iconName: 'Gamepad2', color: 'purple' },
  { id: 'kesehatan', name: 'Kesehatan & Obat', type: 'pengeluaran', iconName: 'HeartPulse', color: 'pink' },
  { id: 'pendidikan', name: 'Pendidikan & Kursus', type: 'pengeluaran', iconName: 'GraduationCap', color: 'indigo' },
  { id: 'cicilan', name: 'Cicilan & Hutang', type: 'pengeluaran', iconName: 'CreditCard', color: 'violet' },
  { id: 'pengeluaran_lain', name: 'Pengeluaran Lainnya', type: 'pengeluaran', iconName: 'MinusCircle', color: 'slate' },
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

export const PAYMENT_METHODS = [
  'Tunai',
  'Transfer Bank',
  'E-Wallet',
  'Kartu Kredit',
  'Lainnya',
] as const;
