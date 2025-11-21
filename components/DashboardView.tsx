import React from 'react';
import { motion } from 'framer-motion';
import { PaymentCardModel } from '../types';
import { TrendingUp, TrendingDown, Activity, PieChart } from 'lucide-react';

interface DashboardViewProps {
  cards: PaymentCardModel[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({ cards }) => {
  const totalBalance = cards.reduce((acc, card) => acc + card.balance, 0);
  
  // Calculate estimated monthly spending (sum of negative transactions)
  const totalSpending = cards.reduce((acc, card) => {
    const cardSpending = card.transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    return acc + cardSpending;
  }, 0);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full max-w-md mx-auto px-6 pt-28 pb-32 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-serif text-4xl">Resumen <span className="italic text-gray-500">Financiero</span></h2>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {/* Main Macro Card */}
        <motion.div variants={item} className="p-6 rounded-3xl bg-black text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-800 to-transparent rounded-bl-full opacity-50" />
            <p className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-2">Patrimonio Total</p>
            <h3 className="text-4xl font-mono tracking-tight font-medium">
                ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h3>
            <div className="mt-6 flex items-center gap-2 text-green-400 text-sm bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                <TrendingUp size={14} /> 
                <span>+2.4% este mes</span>
            </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
            <motion.div variants={item} className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
                    <TrendingDown size={20} />
                </div>
                <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase">Gastos</p>
                <p className="text-xl font-semibold text-gray-900">${totalSpending.toLocaleString()}</p>
            </motion.div>

            <motion.div variants={item} className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                    <PieChart size={20} />
                </div>
                <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase">Tarjetas</p>
                <p className="text-xl font-semibold text-gray-900">{cards.length} Activas</p>
            </motion.div>
        </div>

        {/* Per Card Macros */}
        <motion.div variants={item} className="pt-4">
            <h4 className="font-serif text-xl mb-4">Rendimiento por Tarjeta</h4>
            <div className="space-y-3">
                {cards.map(card => {
                    const cardSpend = card.transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
                    const utilization = Math.min(100, (Math.abs(cardSpend) / (card.balance + Math.abs(cardSpend) + 1)) * 100);
                    
                    return (
                        <div key={card.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-6 rounded-md ${card.colorClass} shadow-sm`}></div>
                                <div>
                                    <p className="font-medium text-sm">{card.network} <span className="text-gray-400 text-xs">•••• {card.last4}</span></p>
                                    <div className="w-24 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                                        <div className="h-full bg-black rounded-full" style={{ width: `${utilization}%` }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-sm font-medium">${card.balance.toLocaleString()}</p>
                                <p className="text-[10px] text-gray-400 uppercase">Saldo</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
};