import React from 'react';
import { Plus, Undo2, Check } from 'lucide-react';
import { AppView } from '../types';
import { motion } from 'framer-motion';

interface BottomActionBarProps {
  currentView: AppView;
  onBack: () => void;
  onConfirm?: () => void;
  onAdd?: () => void;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({ currentView, onBack, onConfirm, onAdd }) => {
  // Do not render this bar in Dashboard or Add Card view as they have their own controls or layout
  if (currentView === 'ADD_CARD' || currentView === 'DASHBOARD') return null;

  return (
    <div className="fixed bottom-8 left-0 w-full px-6 z-50 pointer-events-none">
      <div className="flex justify-between items-center max-w-md mx-auto pointer-events-auto">
        
        {currentView === 'DETAIL' ? (
           <motion.button 
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             onClick={onBack}
             className="w-14 h-14 bg-white text-black rounded-full shadow-xl flex items-center justify-center hover:bg-gray-50 active:scale-90 transition-all"
           >
             <Undo2 size={24} />
           </motion.button>
        ) : (
           <div className="w-14 h-14" /> /* Spacer */
        )}

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onAdd}
          className="h-14 px-8 bg-black text-white shadow-2xl rounded-full flex items-center gap-3 hover:bg-gray-900 transition-colors active:scale-95"
        >
          <Plus size={20} />
          <span className="font-medium text-base tracking-wide">Nueva Tarjeta</span>
        </motion.button>

        {currentView === 'DETAIL' ? (
           <motion.button 
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             onClick={onConfirm}
             className="w-14 h-14 bg-black text-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-800 active:scale-90 transition-all"
           >
             <Check size={24} />
           </motion.button>
        ) : (
            <div className="w-14 h-14" /> /* Spacer */
        )}
      </div>
    </div>
  );
};