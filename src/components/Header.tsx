import React from 'react';
import { Wallet, Download, Upload, RotateCcw, Plus, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenAddModal: () => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
  onImportJSON: () => void;
  onResetData: () => void;
  totalTransactionsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAddModal,
  onExportCSV,
  onExportJSON,
  onImportJSON,
  onResetData,
  totalTransactionsCount,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  Pencatatan Keuangan
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Sparkles className="w-3 h-3 mr-1 text-emerald-500" />
                  Pemasukan & Pengeluaran
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {totalTransactionsCount} transaksi terdaftar dalam sistem
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center flex-wrap gap-2 w-full sm:w-auto justify-end">
            
            {/* Export / Data Actions Dropdown / Quick Buttons */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
              <button
                onClick={onExportCSV}
                title="Ekspor ke CSV / Excel"
                className="px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-white rounded-md transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden md:inline">Ekspor</span> CSV
              </button>
              
              <button
                onClick={onExportJSON}
                title="Backup Data JSON"
                className="px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-white rounded-md transition-colors hidden sm:flex items-center gap-1.5"
              >
                Backup
              </button>

              <button
                onClick={onImportJSON}
                title="Pulihkan Data JSON"
                className="px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-white rounded-md transition-colors flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden md:inline">Import</span>
              </button>

              <button
                onClick={onResetData}
                title="Reset ke Contoh Data"
                className="px-2 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Main Primary Button */}
            <button
              onClick={onOpenAddModal}
              className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-medium text-sm px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer ml-auto sm:ml-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Transaksi</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
