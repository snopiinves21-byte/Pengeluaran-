import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { Transaction } from '../types';
import { formatCompactIDR, formatIDR } from '../utils/formatters';
import { PieChart as PieIcon, BarChart3, Lightbulb, ArrowDownRight, Award } from 'lucide-react';

interface FinancialChartsProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS = [
  '#f43f5e', // rose
  '#f97316', // orange
  '#eab308', // yellow
  '#10b981', // emerald
  '#06b6d4', // cyan
  '#6366f1', // indigo
  '#a855f7', // purple
  '#ec4899', // pink
  '#64748b', // slate
];

export const FinancialCharts: React.FC<FinancialChartsProps> = ({ transactions }) => {
  
  // 1. Prepare Cash Flow per Date / Month
  const cashFlowData = useMemo(() => {
    const map = new Map<string, { date: string; Pemasukan: number; Pengeluaran: number }>();

    // Sort transactions by date ascending for chart
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    sorted.forEach((tx) => {
      const dateKey = tx.date; // YYYY-MM-DD
      const existing = map.get(dateKey) || { date: dateKey, Pemasukan: 0, Pengeluaran: 0 };
      if (tx.type === 'pemasukan') {
        existing.Pemasukan += tx.amount;
      } else {
        existing.Pengeluaran += tx.amount;
      }
      map.set(dateKey, existing);
    });

    return Array.from(map.values()).map((item) => {
      // Format date for chart label
      const d = new Date(item.date + 'T00:00:00');
      const label = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(d);
      return {
        ...item,
        label,
      };
    });
  }, [transactions]);

  // 2. Prepare Category Expense Breakdown
  const categoryExpenseData = useMemo(() => {
    const map = new Map<string, number>();
    let totalExpenseAmount = 0;

    transactions
      .filter((tx) => tx.type === 'pengeluaran')
      .forEach((tx) => {
        const current = map.get(tx.category) || 0;
        map.set(tx.category, current + tx.amount);
        totalExpenseAmount += tx.amount;
      });

    return Array.from(map.entries())
      .map(([name, value]) => ({
        name,
        value,
        percentage: totalExpenseAmount > 0 ? ((value / totalExpenseAmount) * 100).toFixed(1) : '0',
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // 3. Financial Insights
  const insights = useMemo(() => {
    const totalIncome = transactions
      .filter((tx) => tx.type === 'pemasukan')
      .reduce((acc, tx) => acc + tx.amount, 0);

    const totalExpense = transactions
      .filter((tx) => tx.type === 'pengeluaran')
      .reduce((acc, tx) => acc + tx.amount, 0);

    const largestExpense = categoryExpenseData[0];
    
    // Unique active days
    const uniqueDays = new Set(transactions.map((tx) => tx.date)).size || 1;
    const avgDailyExpense = totalExpense / uniqueDays;

    return {
      totalIncome,
      totalExpense,
      largestExpense,
      avgDailyExpense,
      uniqueDays,
    };
  }, [transactions, categoryExpenseData]);

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
        Belum ada data transaksi untuk menampilkan grafik. Silakan tambah transaksi terlebih dahulu.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Cash Flow Bar Chart */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-600" />
                <span>Arus Kas (Pemasukan vs Pengeluaran)</span>
              </h3>
              <p className="text-xs text-slate-500">Perbandingan per tanggal transaksi</p>
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis 
                  dataKey="label" 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                />
                <YAxis 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  tickFormatter={(val) => formatCompactIDR(val)} 
                />
                <Tooltip
                  formatter={(value: any) => [formatIDR(Number(value)), 'Nominal']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="Pemasukan" fill="#10b981" radius={[4, 4, 0, 0]} name="Pemasukan" />
                <Bar dataKey="Pengeluaran" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Pengeluaran" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Expense Donut Chart */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-rose-500" />
                <span>Distribusi Pengeluaran</span>
              </h3>
              <p className="text-xs text-slate-500">Kategori pengeluaran terbesar</p>
            </div>
          </div>

          {categoryExpenseData.length === 0 ? (
            <div className="h-72 flex items-center justify-center text-xs text-slate-400">
              Belum ada transaksi pengeluaran.
            </div>
          ) : (
            <div className="h-72 w-full flex flex-col sm:flex-row items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryExpenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryExpenseData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any) => [formatIDR(Number(value)), 'Total']}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend 
                    layout="vertical" 
                    align="right" 
                    verticalAlign="middle"
                    formatter={(value, entry: any) => {
                      const item = categoryExpenseData.find((c) => c.name === value);
                      return (
                        <span className="text-xs text-slate-700 font-medium">
                          {value} ({item?.percentage}%)
                        </span>
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>

      {/* Smart Financial Insights Cards */}
      <div className="bg-linear-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <Lightbulb className="w-4 h-4" />
          <span>Analisis & Ringkasan Cerdas</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Largest Expense */}
          <div className="bg-white/10 rounded-xl p-4 border border-white/10 backdrop-blur-xs">
            <div className="text-xs text-slate-300 mb-1 flex items-center gap-1.5">
              <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />
              Pengeluaran Terbesar
            </div>
            <div className="text-lg font-bold text-white">
              {insights.largestExpense ? insights.largestExpense.name : 'Belum Ada'}
            </div>
            <div className="text-xs text-emerald-400 mt-1 font-semibold">
              {insights.largestExpense ? `${formatIDR(insights.largestExpense.value)} (${insights.largestExpense.percentage}%)` : '-'}
            </div>
          </div>

          {/* Average Daily Expense */}
          <div className="bg-white/10 rounded-xl p-4 border border-white/10 backdrop-blur-xs">
            <div className="text-xs text-slate-300 mb-1 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-teal-400" />
              Rata-rata Pengeluaran Harian
            </div>
            <div className="text-lg font-bold text-white">
              {formatIDR(insights.avgDailyExpense)}
            </div>
            <div className="text-xs text-slate-300 mt-1">
              Dihitung berdasarkan {insights.uniqueDays} hari aktif
            </div>
          </div>

          {/* Cashflow Ratio */}
          <div className="bg-white/10 rounded-xl p-4 border border-white/10 backdrop-blur-xs">
            <div className="text-xs text-slate-300 mb-1">
              Rasio Pengeluaran / Pemasukan
            </div>
            <div className="text-lg font-bold text-white">
              {insights.totalIncome > 0
                ? `${((insights.totalExpense / insights.totalIncome) * 100).toFixed(1)}%`
                : 'N/A'}
            </div>
            <div className="text-xs text-slate-300 mt-1">
              {insights.totalIncome - insights.totalExpense >= 0
                ? '🟢 Kondisi keuangan Anda memiliki sisa anggaran positif.'
                : '🔴 Pengeluaran Anda melebihi total pemasukan.'}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
