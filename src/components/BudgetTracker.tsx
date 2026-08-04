import React, { useState } from 'react';
import { Target, AlertTriangle, Plus, Check, Edit2 } from 'lucide-react';
import { CategoryBudget, Transaction } from '../types';
import { EXPENSE_CATEGORIES } from '../data/categories';
import { formatIDR } from '../utils/formatters';

interface BudgetTrackerProps {
  budgets: CategoryBudget[];
  transactions: Transaction[];
  onUpdateBudget: (category: string, limitAmount: number) => void;
}

export const BudgetTracker: React.FC<BudgetTrackerProps> = ({
  budgets,
  transactions,
  onUpdateBudget,
}) => {
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newLimit, setNewLimit] = useState<number | ''>('');

  // Calculate spent per category
  const getSpentForCategory = (catName: string) => {
    return transactions
      .filter((tx) => tx.type === 'pengeluaran' && tx.category === catName)
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  const handleOpenEdit = (catName: string, currentLimit: number) => {
    setEditingCategory(catName);
    setNewLimit(currentLimit);
  };

  const handleSaveBudget = (catName: string) => {
    if (typeof newLimit === 'number' && newLimit >= 0) {
      onUpdateBudget(catName, newLimit);
    }
    setEditingCategory(null);
    setNewLimit('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-600" />
            <span>Target & Batas Anggaran Bulanan</span>
          </h2>
          <p className="text-xs text-slate-500">
            Tetapkan batas maksimal pengeluaran per kategori untuk menjaga disiplin keuangan
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXPENSE_CATEGORIES.map((cat) => {
          const budgetItem = budgets.find((b) => b.category === cat.name);
          const limit = budgetItem ? budgetItem.limitAmount : 0;
          const spent = getSpentForCategory(cat.name);
          const percentage = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0;
          const isOver = limit > 0 && spent > limit;
          const isWarning = limit > 0 && spent >= limit * 0.8 && !isOver;

          const isEditing = editingCategory === cat.name;

          return (
            <div
              key={cat.id}
              className={`p-4 rounded-xl border transition-all ${
                isOver
                  ? 'bg-rose-50/50 border-rose-200'
                  : isWarning
                  ? 'bg-amber-50/50 border-amber-200'
                  : 'bg-slate-50/50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-slate-900">{cat.name}</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={newLimit}
                      onChange={(e) => setNewLimit(e.target.value ? Number(e.target.value) : '')}
                      placeholder="Rp limit"
                      className="w-28 px-2 py-1 text-xs border border-slate-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-white"
                    />
                    <button
                      onClick={() => handleSaveBudget(cat.name)}
                      className="p-1 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleOpenEdit(cat.name, limit)}
                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>{limit > 0 ? 'Ubah Limit' : '+ Set Limit'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-baseline justify-between text-xs text-slate-600 mb-2">
                <div>
                  Terpakai: <span className="font-bold text-slate-900">{formatIDR(spent)}</span>
                </div>
                <div>
                  Batas: <span className="font-bold text-slate-900">{limit > 0 ? formatIDR(limit) : 'Belum diatur'}</span>
                </div>
              </div>

              {/* Progress Bar */}
              {limit > 0 && (
                <div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isOver ? 'bg-rose-600' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] mt-1.5 font-medium">
                    <span className={isOver ? 'text-rose-600 font-bold' : isWarning ? 'text-amber-600' : 'text-slate-500'}>
                      {percentage.toFixed(0)}% terpakai
                    </span>

                    {isOver && (
                      <span className="text-rose-600 flex items-center gap-1 font-bold">
                        <AlertTriangle className="w-3 h-3" />
                        Over Budget ({formatIDR(spent - limit)})
                      </span>
                    )}

                    {isWarning && (
                      <span className="text-amber-600 flex items-center gap-1">
                        Hampir Mencapai Batas
                      </span>
                    )}

                    {!isOver && !isWarning && limit > 0 && (
                      <span className="text-emerald-600">
                        Sisa: {formatIDR(limit - spent)}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
