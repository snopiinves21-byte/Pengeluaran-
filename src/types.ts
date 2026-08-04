export type TransactionType = 'pemasukan' | 'pengeluaran';

export type PaymentMethod = 'Tunai' | 'Transfer Bank' | 'E-Wallet' | 'Kartu Kredit' | 'Lainnya';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  iconName: string;
  color: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  description: string;
  paymentMethod: PaymentMethod;
  createdAt: number;
}

export interface CategoryBudget {
  category: string;
  limitAmount: number;
}

export interface FilterState {
  searchQuery: string;
  type: 'all' | TransactionType;
  category: string;
  monthYear: string; // YYYY-MM or 'all'
  sortBy: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';
}
