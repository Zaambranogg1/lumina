
import React, { useState } from 'react';
import { Transaction } from '../types';
import { ShoppingBag, Tv, ArrowDownLeft, Coffee, ArrowUp, ArrowDown } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

type SortKey = 'date' | 'merchant' | 'amount';
type SortDirection = 'asc' | 'desc';

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  const [sortConfig, setSortConfig] = useState<{key: SortKey, direction: SortDirection}>({
    key: 'date',
    direction: 'desc'
  });

  const handleSort = (key: SortKey) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const getIcon = (cat: string) => {
    if (cat.includes('Comestibles') || cat.includes('Groceries')) return <ShoppingBag size={20} />;
    if (cat.includes('Entretenimiento') || cat.includes('Entertainment')) return <Tv size={20} />;
    if (cat.includes('Ingresos') || cat.includes('Income') || cat.includes('Transfer')) return <ArrowDownLeft size={20} />;
    if (cat.includes('Comida') || cat.includes('Food')) return <Coffee size={20} />;
    return <ShoppingBag size={20} />;
  };

  const parseDate = (dateStr: string): number => {
    const now = new Date();
    const lower = dateStr.toLowerCase();
    
    if (lower === 'hoy' || lower === 'today') return now.getTime();
    if (lower === 'ayer' || lower === 'yesterday') return now.getTime() - 86400000;
    
    // Simple parsing for "15 Nov" format assuming current year
    const months: {[key: string]: number} = {
      'ene': 0, 'feb': 1, 'mar': 2, 'abr': 3, 'may': 4, 'jun': 5, 
      'jul': 6, 'ago': 7, 'sep': 8, 'oct': 9, 'nov': 10, 'dic': 11,
      'jan': 0, 'apr': 3, 'aug': 7, 'dec': 11
    };
    
    const parts = lower.split(' ');
    if (parts.length === 2) {
      const day = parseInt(parts[0]);
      const monthStr = parts[1].substring(0, 3);
      const month = months[monthStr];
      if (!isNaN(day) && month !== undefined) {
        const d = new Date();
        d.setMonth(month);
        d.setDate(day);
        return d.getTime();
      }
    }
    return 0;
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aValue: any = a[sortConfig.key as keyof Transaction];
    let bValue: any = b[sortConfig.key as keyof Transaction];

    if (sortConfig.key === 'date') {
      aValue = parseDate(a.date);
      bValue = parseDate(b.date);
    } else if (sortConfig.key === 'merchant') {
      aValue = a.merchant.toLowerCase();
      bValue = b.merchant.toLowerCase();
    }

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const SortHeader = ({ label, sortKey }: { label: string, sortKey: SortKey }) => (
    <button 
      onClick={() => handleSort(sortKey)}
      className={`
        flex items-center gap-1 text-xs font-medium uppercase tracking-wider transition-colors
        ${sortConfig.key === sortKey ? 'text-black' : 'text-gray-400 hover:text-gray-600'}
      `}
    >
      {label}
      {sortConfig.key === sortKey && (
        sortConfig.direction === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
      )}
    </button>
  );

  if (transactions.length === 0) {
      return (
          <div className="p-8 text-center text-gray-400 font-sans text-sm">
              No hay actividad reciente.
          </div>
      )
  }

  return (
    <div className="mt-8 px-2">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-lg font-serif font-semibold">Actividad Reciente</h3>
      </div>
      
      {/* Sort Controls */}
      <div className="flex items-center justify-between px-4 mb-2 pb-2 border-b border-gray-100">
        <div className="w-10"></div> {/* Spacer for icon column */}
        <div className="flex-1 pl-4">
           <div className="flex gap-6">
              <SortHeader label="Fecha" sortKey="date" />
              <SortHeader label="Comercio" sortKey="merchant" />
           </div>
        </div>
        <SortHeader label="Monto" sortKey="amount" />
      </div>

      <div className="space-y-1">
        {sortedTransactions.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-white group-hover:shadow-sm transition-all">
                {getIcon(t.category)}
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">{t.merchant}</p>
                <p className="text-xs text-gray-500">{t.date} • {t.category}</p>
              </div>
            </div>
            <div className={`font-semibold text-sm tabular-nums ${t.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
              {t.amount > 0 ? '+' : ''}{t.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
