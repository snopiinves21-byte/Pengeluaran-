import React from 'react';
import { ArrowUpCircle, ArrowDownCircle, Wallet, TrendingUp, ShieldCheck, AlertCircle } from 'lucide-react';
import { formatIDR } from '../utils/formatters';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  incomeCount: number;
  expenseCount: number;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({
  totalIncome,
  totalExpense,
  netBalance,
  incomeCount,
  expenseCount,
}) => {
  const savingsRate = totalIncome > 0 ? Math.max(0, Math.min(100, ((totalIncome - totalExpense) / totalIncome) * 100)) : 0;

  const getFinancialStatus = () => {
    if (totalIncome === 0 && totalExpense === 0) return { label: 'Belum Ada Data', color: 'text-slate-500 bg-slate-100 border-slate-200', icon: ShieldCheck };
    if (netBalance < 0) return { label: 'Defisit / Boros', color: 'text-rose-700 bg-rose-50 border-rose-200', icon: AlertCircle };
    if (savingsRate >= 30) return { label: 'Sangat Sehat (>30% Tabungan)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200', icon: ShieldCheck };
    if (savingsRate >= 10) return { label: 'Cukup Sehat (10-30% Tabungan)', color: 'text-teal-700 bg-teal-50 border-teal-200', icon: ShieldCheck };
    return { label: 'Waspada (Pengeluaran Tinggi)', color: 'text-amber-700 bg-amber-50 border-amber-200', icon: AlertCircle };
  };

  const status = getFinancialStatus();
  const StatusIcon = status.icon;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      
      {/* Total Pemasukan */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Total Pemasukan
          </span>
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ArrowUpCircle className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 tracking-tight">
          {formatIDR(totalIncome)}
        </div>
        <div className="mt-2 flex items-center text-xs text-slate-500">
          <span className="font-medium text-emerald-600">{incomeCount} transaksi</span>
          <span className="mx-1.5">•</span>
          <span>Pemasukan bulan ini</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500" />
      </div>

      {/* Total Pengeluaran */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Total Pengeluaran
          </span>
          <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <ArrowDownCircle className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 tracking-tight">
          {formatIDR(totalExpense)}
        </div>
        <div className="mt-2 flex items-center text-xs text-slate-500">
          <span className="font-medium text-rose-600">{expenseCount} transaksi</span>
          <span className="mx-1.5">•</span>
          <span>
            {totalIncome > 0 ? `${((totalExpense / totalIncome) * 100).toFixed(0)}% dari pemasukan` : 'Pengeluaran aktif'}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-rose-500" />
      </div>

      {/* Sisa Kas / Saldo Bersih */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Saldo Bersih (Sisa)
          </span>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${netBalance >= 0 ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-100 text-rose-700'}`}>
            <Wallet className="w-5 h-5" />
          </div>
        </div>
        <div className={`text-2xl font-bold tracking-tight ${netBalance >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
          {formatIDR(netBalance)}
        </div>
        <div className="mt-2 flex items-center text-xs text-slate-500">
          <span className="font-medium text-slate-700">
            {netBalance >= 0 ? 'Surplus Keuangan' : 'Defisit Anggaran'}
          </span>
        </div>
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${netBalance >= 0 ? 'bg-indigo-500' : 'bg-rose-500'}`} />
      </div>

      {/* Tingkat Tabungan / Status */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Tingkat Tabungan
            </span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {savingsRate.toFixed(1)}%
            </span>
            <span className="text-xs text-slate-500">tersimpan</span>
          </div>
        </div>

        <div className="mt-3">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${status.color}`}>
            <StatusIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{status.label}</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-500" />
      </div>

    </div>
  );
};
