import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Trash2,
  ArrowUpDown,
  Filter,
  Check,
  Edit2,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
} from 'lucide-react';
import { Transaction } from '../types';

interface DataTableProps {
  transactions: Transaction[];
  onUpdateTransactions: (updated: Transaction[]) => void;
  currencySymbol: string;
  onOpenPdfPage?: (page: number) => void;
}

export const DataTable: React.FC<DataTableProps> = ({
  transactions,
  onUpdateTransactions,
  currencySymbol,
  onOpenPdfPage,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'debit' | 'credit'>('all');
  const [selectedPageFilter, setSelectedPageFilter] = useState<number | 'all'>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sortField, setSortField] = useState<'date' | 'amount' | 'page'>('page');
  const [sortAsc, setSortAsc] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  // Unique pages available in dataset
  const uniquePages = useMemo(() => {
    const pages = Array.from(new Set(transactions.map((t) => t.page))).sort((a, b) => a - b);
    return pages;
  }, [transactions]);

  // Filtered & Sorted Transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        // Search Filter
        if (searchTerm) {
          const q = searchTerm.toLowerCase();
          const matchDesc = tx.description.toLowerCase().includes(q);
          const matchRef = tx.reference?.toLowerCase().includes(q);
          const matchDate = tx.date.toLowerCase().includes(q);
          const matchAmt = tx.amount.toString().includes(q);
          if (!matchDesc && !matchRef && !matchDate && !matchAmt) return false;
        }

        // Type Filter
        if (filterType === 'debit' && (tx.debit === null || tx.debit === 0)) return false;
        if (filterType === 'credit' && (tx.credit === null || tx.credit === 0)) return false;

        // Page Filter
        if (selectedPageFilter !== 'all' && tx.page !== selectedPageFilter) return false;

        return true;
      })
      .sort((a, b) => {
        let comp = 0;
        if (sortField === 'date') {
          comp = new Date(a.date).getTime() - new Date(b.date).getTime();
        } else if (sortField === 'amount') {
          comp = a.amount - b.amount;
        } else {
          comp = a.page - b.page;
        }
        return sortAsc ? comp : -comp;
      });
  }, [transactions, searchTerm, filterType, selectedPageFilter, sortField, sortAsc]);

  // Paginated Slices
  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / pageSize));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  // Handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(new Set(paginatedData.map((t) => t.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDeleteSelected = () => {
    if (selectedIds.size === 0) return;
    const updated = transactions.filter((t) => !selectedIds.has(t.id));
    onUpdateTransactions(updated);
    setSelectedIds(new Set());
  };

  const handleCellChange = (id: string, field: keyof Transaction, value: any) => {
    const updated = transactions.map((t) => {
      if (t.id !== id) return t;

      const updatedTx = { ...t, [field]: value, isModified: true };

      // Auto update amount if debit/credit edited
      if (field === 'debit') {
        const d = parseFloat(value) || null;
        updatedTx.debit = d;
        updatedTx.amount = d ? -Math.abs(d) : updatedTx.credit || 0;
      } else if (field === 'credit') {
        const c = parseFloat(value) || null;
        updatedTx.credit = c;
        updatedTx.amount = c ? Math.abs(c) : updatedTx.debit ? -Math.abs(updatedTx.debit) : 0;
      }

      return updatedTx;
    });
    onUpdateTransactions(updated);
  };

  const handleAddNewRow = () => {
    const newTx: Transaction = {
      id: `tx-custom-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
      description: 'New Transaction',
      debit: 0,
      credit: null,
      amount: 0,
      balance: null,
      page: 1,
      isModified: true,
    };
    onUpdateTransactions([newTx, ...transactions]);
    setEditingId(newTx.id);
  };

  const handleInvertSigns = () => {
    const updated = transactions.map((t) => ({
      ...t,
      debit: t.credit,
      credit: t.debit,
      amount: -t.amount,
      isModified: true,
    }));
    onUpdateTransactions(updated);
  };

  const handleTrimDescriptions = () => {
    const updated = transactions.map((t) => ({
      ...t,
      description: t.description.replace(/\s{2,}/g, ' ').trim(),
      isModified: true,
    }));
    onUpdateTransactions(updated);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
      {/* Table Toolbar */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        
        {/* Search & Type Filters */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative min-w-[220px] max-w-sm flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search description, ref, amount..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-teal-500 transition-colors text-slate-800 dark:text-slate-100 placeholder-slate-400"
            />
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                filterType === 'all'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All ({transactions.length})
            </button>
            <button
              onClick={() => setFilterType('debit')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                filterType === 'debit'
                  ? 'bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-300 font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Withdrawals
            </button>
            <button
              onClick={() => setFilterType('credit')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                filterType === 'credit'
                  ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Deposits
            </button>
          </div>

          {/* Page Filter if > 1 page */}
          {uniquePages.length > 1 && (
            <select
              value={selectedPageFilter}
              onChange={(e) => {
                setSelectedPageFilter(e.target.value === 'all' ? 'all' : parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Pages (1-{uniquePages.length})</option>
              {uniquePages.map((p) => (
                <option key={p} value={p}>Page {p}</option>
              ))}
            </select>
          )}
        </div>

        {/* Action Buttons: Add, Delete, Utilities */}
        <div className="flex items-center gap-2 self-end lg:self-auto">
          {selectedIds.size > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-semibold flex items-center gap-1.5 hover:bg-rose-100 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete ({selectedIds.size})
            </button>
          )}

          <button
            onClick={handleAddNewRow}
            className="px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-semibold flex items-center gap-1.5 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Row
          </button>

          {/* Quick Clean Dropdown */}
          <button
            onClick={handleInvertSigns}
            title="Swap Debit & Credit columns"
            className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-xs flex items-center gap-1 border border-slate-200 dark:border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Swap Signs</span>
          </button>
        </div>

      </div>

      {/* Grid / Table */}
      <div className="overflow-x-auto min-h-[380px] max-h-[600px] overflow-y-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead className="bg-slate-50/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 font-semibold sticky top-0 z-10 backdrop-blur-xs border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="p-3 w-10 text-center">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={paginatedData.length > 0 && paginatedData.every((t) => selectedIds.has(t.id))}
                  className="rounded text-teal-600 focus:ring-teal-500"
                />
              </th>
              <th className="p-3 cursor-pointer select-none" onClick={() => { setSortField('date'); setSortAsc(!sortAsc); }}>
                <div className="flex items-center gap-1">
                  <span>Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="p-3 min-w-[240px]">Description</th>
              <th className="p-3">Reference #</th>
              <th className="p-3 text-right">Withdrawal (-)</th>
              <th className="p-3 text-right">Deposit (+)</th>
              <th className="p-3 text-right">Balance</th>
              <th className="p-3 text-center cursor-pointer select-none" onClick={() => { setSortField('page'); setSortAsc(!sortAsc); }}>
                <div className="flex items-center justify-center gap-1">
                  <span>Page</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-xs">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-400">
                  No transactions match your search filter.
                </td>
              </tr>
            ) : (
              paginatedData.map((tx) => {
                const isSelected = selectedIds.has(tx.id);
                return (
                  <tr
                    key={tx.id}
                    className={`hover:bg-teal-50/40 dark:hover:bg-teal-950/20 transition-colors ${
                      isSelected ? 'bg-teal-50/70 dark:bg-teal-950/40' : ''
                    }`}
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(tx.id)}
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                    </td>

                    {/* Date */}
                    <td className="p-3 whitespace-nowrap">
                      <input
                        type="text"
                        value={tx.date}
                        onChange={(e) => handleCellChange(tx.id, 'date', e.target.value)}
                        className="w-24 bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none"
                      />
                    </td>

                    {/* Description */}
                    <td className="p-3 font-sans">
                      <input
                        type="text"
                        value={tx.description}
                        onChange={(e) => handleCellChange(tx.id, 'description', e.target.value)}
                        className="w-full bg-transparent hover:bg-white dark:hover:bg-slate-800 px-2 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none text-slate-800 dark:text-slate-200 font-medium"
                      />
                    </td>

                    {/* Reference # */}
                    <td className="p-3 whitespace-nowrap text-slate-500">
                      <input
                        type="text"
                        placeholder="—"
                        value={tx.reference || ''}
                        onChange={(e) => handleCellChange(tx.id, 'reference', e.target.value)}
                        className="w-20 bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none"
                      />
                    </td>

                    {/* Withdrawal (Debit) */}
                    <td className="p-3 text-right whitespace-nowrap text-rose-600 dark:text-rose-400 font-semibold">
                      <input
                        type="number"
                        step="0.01"
                        placeholder="—"
                        value={tx.debit !== null ? tx.debit : ''}
                        onChange={(e) => handleCellChange(tx.id, 'debit', e.target.value)}
                        className="w-24 text-right bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none"
                      />
                    </td>

                    {/* Deposit (Credit) */}
                    <td className="p-3 text-right whitespace-nowrap text-emerald-600 dark:text-emerald-400 font-semibold">
                      <input
                        type="number"
                        step="0.01"
                        placeholder="—"
                        value={tx.credit !== null ? tx.credit : ''}
                        onChange={(e) => handleCellChange(tx.id, 'credit', e.target.value)}
                        className="w-24 text-right bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none"
                      />
                    </td>

                    {/* Running Balance */}
                    <td className="p-3 text-right whitespace-nowrap text-slate-700 dark:text-slate-300">
                      <input
                        type="number"
                        step="0.01"
                        placeholder="—"
                        value={tx.balance !== null ? tx.balance : ''}
                        onChange={(e) => handleCellChange(tx.id, 'balance', parseFloat(e.target.value) || null)}
                        className="w-24 text-right bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-teal-500 focus:outline-none"
                      />
                    </td>

                    {/* Page */}
                    <td className="p-3 text-center whitespace-nowrap">
                      <span
                        onClick={() => onOpenPdfPage?.(tx.page)}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold cursor-pointer hover:bg-teal-100 dark:hover:bg-teal-900/60"
                        title="View page in PDF preview"
                      >
                        P.{tx.page}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span>Showing {Math.min(filteredTransactions.length, (currentPage - 1) * pageSize + 1)} to {Math.min(filteredTransactions.length, currentPage * pageSize)} of {filteredTransactions.length} transactions</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(parseInt(e.target.value));
              setCurrentPage(1);
            }}
            className="px-2 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs"
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
            <option value={100}>100 / page</option>
            <option value={250}>250 / page</option>
            <option value={1000}>1000 / page</option>
          </select>
        </div>

        {/* Page Nav */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
          >
            <ChevronsLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <span className="px-2.5 font-mono text-xs">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
          >
            <ChevronsRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
