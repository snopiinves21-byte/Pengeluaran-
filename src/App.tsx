import React, { useState, useEffect, useMemo } from 'react';
import { 
  Layers, 
  BarChart3, 
  Target, 
  Plus, 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Sparkles,
  Info
} from 'lucide-react';
import { Transaction, CategoryBudget } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS } from './data/sampleData';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { FinancialCharts } from './components/FinancialCharts';
import { BudgetTracker } from './components/BudgetTracker';
import { ExportImportModal } from './components/ExportImportModal';
import { downloadCSV, formatIDR } from './utils/formatters';

type TabType = 'transaksi' | 'grafik' | 'anggaran';

const STORAGE_KEY_TRANSACTIONS = 'pencatatan_keuangan_transactions_v1';
const STORAGE_KEY_BUDGETS = 'pencatatan_keuangan_budgets_v1';

export default function App() {
  // Load initial state from LocalStorage or defaults
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TRANSACTIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved transactions', e);
    }
    return INITIAL_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState<CategoryBudget[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BUDGETS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved budgets', e);
    }
    return INITIAL_BUDGETS;
  });

  const [activeTab, setActiveTab] = useState<TabType>('transaksi');
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Save to LocalStorage on state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to save transactions', e);
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BUDGETS, JSON.stringify(budgets));
    } catch (e) {
      console.error('Failed to save budgets', e);
    }
  }, [budgets]);

  // Derived Totals
  const { totalIncome, totalExpense, netBalance, incomeCount, expenseCount, availableMonths } = useMemo(() => {
    let incomeSum = 0;
    let expenseSum = 0;
    let inCount = 0;
    let exCount = 0;
    const monthsSet = new Set<string>();

    transactions.forEach((tx) => {
      if (tx.type === 'pemasukan') {
        incomeSum += tx.amount;
        inCount++;
      } else {
        expenseSum += tx.amount;
        exCount++;
      }
      if (tx.date && tx.date.length >= 7) {
        monthsSet.add(tx.date.substring(0, 7)); // YYYY-MM
      }
    });

    const monthsArray = Array.from(monthsSet).sort().reverse();

    return {
      totalIncome: incomeSum,
      totalExpense: expenseSum,
      netBalance: incomeSum - expenseSum,
      incomeCount: inCount,
      expenseCount: exCount,
      availableMonths: monthsArray,
    };
  }, [transactions]);

  // Handlers
  const handleAddOrUpdateTransaction = (txData: Omit<Transaction, 'id' | 'createdAt'>) => {
    if (editingTransaction) {
      // Edit
      setTransactions((prev) =>
        prev.map((t) => (t.id === editingTransaction.id ? { ...t, ...txData } : t))
      );
      setEditingTransaction(null);
    } else {
      // Add
      const newTx: Transaction = {
        ...txData,
        id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        createdAt: Date.now(),
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEditClick = (tx: Transaction) => {
    setEditingTransaction(tx);
    setIsAddFormOpen(true);
  };

  const handleUpdateBudget = (category: string, limitAmount: number) => {
    setBudgets((prev) => {
      const existingIndex = prev.findIndex((b) => b.category === category);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { category, limitAmount };
        return updated;
      }
      return [...prev, { category, limitAmount }];
    });
  };

  const handleResetData = () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan data ke contoh awal? Seluruh perubahan saat ini akan diganti.')) {
      setTransactions(INITIAL_TRANSACTIONS);
      setBudgets(INITIAL_BUDGETS);
    }
  };

  const handleExportCSV = () => {
    const formattedData = transactions.map((t) => ({
      ID: t.id,
      Tanggal: t.date,
      Tipe: t.type === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran',
      Nominal: t.amount,
      Kategori: t.category,
      Metode_Pembayaran: t.paymentMethod,
      Catatan: t.description,
    }));
    downloadCSV(formattedData, `pencatatan_keuangan_${new Date().toISOString().slice(0, 10)}.csv`);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify({ transactions, budgets }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_pencatatan_keuangan_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  };

  const handleImportData = (newTxs: Transaction[], newBudgets?: CategoryBudget[]) => {
    setTransactions(newTxs);
    if (newBudgets && newBudgets.length > 0) {
      setBudgets(newBudgets);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-20">
      
      {/* Top Application Header */}
      <Header
        onOpenAddModal={() => {
          setEditingTransaction(null);
          setIsAddFormOpen(true);
        }}
        onExportCSV={handleExportCSV}
        onExportJSON={handleExportJSON}
        onImportJSON={() => setIsImportModalOpen(true)}
        onResetData={handleResetData}
        totalTransactionsCount={transactions.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Financial Summary Cards */}
        <SummaryCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          netBalance={netBalance}
          incomeCount={incomeCount}
          expenseCount={expenseCount}
        />

        {/* Tab Navigation */}
        <div className="flex items-center justify-between border-b border-slate-200">
          <div className="flex gap-2 sm:gap-6 overflow-x-auto py-1 no-scrollbar">
            
            <button
              onClick={() => setActiveTab('transaksi')}
              className={`py-3 px-1 border-b-2 text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${
                activeTab === 'transaksi'
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Daftar Transaksi ({transactions.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('grafik')}
              className={`py-3 px-1 border-b-2 text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${
                activeTab === 'grafik'
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analisis & Grafik</span>
            </button>

            <button
              onClick={() => setActiveTab('anggaran')}
              className={`py-3 px-1 border-b-2 text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${
                activeTab === 'anggaran'
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Target className="w-4 h-4" />
              <span>Target Anggaran</span>
            </button>

          </div>

          <div className="hidden sm:block text-xs text-slate-500 font-medium">
            Saldo: <span className="text-slate-900 font-bold">{formatIDR(netBalance)}</span>
          </div>
        </div>

        {/* Tab Content Views */}
        <div>
          {activeTab === 'transaksi' && (
            <TransactionList
              transactions={transactions}
              onEdit={handleEditClick}
              onDelete={handleDeleteTransaction}
              availableMonths={availableMonths}
            />
          )}

          {activeTab === 'grafik' && (
            <FinancialCharts transactions={transactions} />
          )}

          {activeTab === 'anggaran' && (
            <BudgetTracker
              budgets={budgets}
              transactions={transactions}
              onUpdateBudget={handleUpdateBudget}
            />
          )}
        </div>

      </main>

      {/* Floating Action Button on Mobile */}
      <div className="fixed bottom-5 right-5 sm:hidden z-20">
        <button
          onClick={() => {
            setEditingTransaction(null);
            setIsAddFormOpen(true);
          }}
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white flex items-center justify-center shadow-lg transition-transform"
        >
          <Plus className="w-7 h-7" />
        </button>
      </div>

      {/* Add/Edit Transaction Modal */}
      <TransactionForm
        isOpen={isAddFormOpen}
        onClose={() => {
          setIsAddFormOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleAddOrUpdateTransaction}
        editingTransaction={editingTransaction}
      />

      {/* Import Modal */}
      <ExportImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportData={handleImportData}
      />

    </div>
  );
}
