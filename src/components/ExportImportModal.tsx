import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Transaction, CategoryBudget } from '../types';

interface ExportImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportData: (transactions: Transaction[], budgets?: CategoryBudget[]) => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  isOpen,
  onClose,
  onImportData,
}) => {
  const [jsonText, setJsonText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        processJSON(content);
      } catch {
        setErrorMsg('Gagal membaca file JSON. Pastikan format valid.');
      }
    };
    reader.readAsText(file);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processJSON(jsonText);
  };

  const processJSON = (raw: string) => {
    try {
      setErrorMsg(null);
      setSuccessMsg(null);
      const parsed = JSON.parse(raw);

      let txList: Transaction[] = [];
      let budgetList: CategoryBudget[] = [];

      if (Array.isArray(parsed)) {
        txList = parsed;
      } else if (parsed.transactions && Array.isArray(parsed.transactions)) {
        txList = parsed.transactions;
        if (parsed.budgets && Array.isArray(parsed.budgets)) {
          budgetList = parsed.budgets;
        }
      } else {
        throw new Error('Format data tidak sesuai.');
      }

      // Basic validation
      if (txList.length === 0) {
        throw new Error('Data JSON tidak berisi transaksi.');
      }

      onImportData(txList, budgetList);
      setSuccessMsg(`Berhasil mengimpor ${txList.length} transaksi!`);
      setTimeout(() => {
        onClose();
        setSuccessMsg(null);
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message || 'Format JSON tidak valid.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Upload className="w-4 h-4 text-emerald-600" />
            <span>Import / Pulihkan Data</span>
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-700 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Option 1: File Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">
              1. Unggah File Backup JSON
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
            />
          </div>

          <div className="relative flex py-1 items-center">
            <div className="grow border-t border-slate-200"></div>
            <span className="shrink uppercase px-2 text-[10px] text-slate-400 font-bold">Atau Paste Text</span>
            <div className="grow border-t border-slate-200"></div>
          </div>

          {/* Option 2: Paste JSON */}
          <form onSubmit={handleTextSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                2. Tempel Kode JSON
              </label>
              <textarea
                rows={4}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                placeholder='[{"id":"1", "type":"pemasukan", "amount":100000, ...}]'
                className="w-full p-3 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={!jsonText.trim()}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Import Data JSON</span>
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
