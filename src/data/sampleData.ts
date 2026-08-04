import { Transaction, CategoryBudget } from '../types';
import { getTodayString, getCurrentMonthYearString } from '../utils/formatters';

const getRelativeDate = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    type: 'pemasukan',
    amount: 12500000,
    category: 'Gaji Utama',
    date: getRelativeDate(3),
    description: 'Gaji Bulanan PT Digital Karya',
    paymentMethod: 'Transfer Bank',
    createdAt: Date.now() - 3 * 86400000,
  },
  {
    id: 'tx-2',
    type: 'pemasukan',
    amount: 1500000,
    category: 'Bonus & Tunjangan',
    date: getRelativeDate(2),
    description: 'Bonus Performa Q3',
    paymentMethod: 'Transfer Bank',
    createdAt: Date.now() - 2 * 86400000,
  },
  {
    id: 'tx-3',
    type: 'pengeluaran',
    amount: 850000,
    category: 'Belanja Harian & Rumah',
    date: getRelativeDate(3),
    description: 'Belanja Bulanan Supermarket',
    paymentMethod: 'E-Wallet',
    createdAt: Date.now() - 3 * 86400000 + 1000,
  },
  {
    id: 'tx-4',
    type: 'pengeluaran',
    amount: 350000,
    category: 'Tagihan & Utilitas',
    date: getRelativeDate(2),
    description: 'Listrik PLN & WiFi Indihome',
    paymentMethod: 'Transfer Bank',
    createdAt: Date.now() - 2 * 86400000 + 1000,
  },
  {
    id: 'tx-5',
    type: 'pengeluaran',
    amount: 120000,
    category: 'Transportasi & Bensin',
    date: getRelativeDate(1),
    description: 'Isi Bensin Pertamax & Tol',
    paymentMethod: 'Tunai',
    createdAt: Date.now() - 1 * 86400000,
  },
  {
    id: 'tx-6',
    type: 'pengeluaran',
    amount: 245000,
    category: 'Makanan & Minuman',
    date: getRelativeDate(1),
    description: 'Makan Malam bersama Keluarga',
    paymentMethod: 'E-Wallet',
    createdAt: Date.now() - 1 * 86400000 + 2000,
  },
  {
    id: 'tx-7',
    type: 'pengeluaran',
    amount: 150000,
    category: 'Hiburan & Rekreasi',
    date: getTodayString(),
    description: 'Tiket Bioskop XXI & Popcorn',
    paymentMethod: 'E-Wallet',
    createdAt: Date.now(),
  },
  {
    id: 'tx-8',
    type: 'pemasukan',
    amount: 750000,
    category: 'Sampingan / Bisnis',
    date: getTodayString(),
    description: 'Project Freelance UI Design',
    paymentMethod: 'Transfer Bank',
    createdAt: Date.now() + 500,
  },
];

export const INITIAL_BUDGETS: CategoryBudget[] = [
  { category: 'Makanan & Minuman', limitAmount: 3000000 },
  { category: 'Belanja Harian & Rumah', limitAmount: 2500000 },
  { category: 'Transportasi & Bensin', limitAmount: 1200000 },
  { category: 'Tagihan & Utilitas', limitAmount: 1500000 },
  { category: 'Hiburan & Rekreasi', limitAmount: 1000000 },
];
