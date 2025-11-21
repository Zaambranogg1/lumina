import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CardNetwork, CardType, PaymentCardModel } from '../types';
import { Check, ChevronDown, X } from 'lucide-react';
import { PaymentCard } from './PaymentCard';

interface AddCardFormProps {
  onSave: (card: PaymentCardModel) => void;
  onCancel: () => void;
}

const GRADIENTS = [
  { label: 'Atardecer', class: 'bg-gradient-to-br from-amber-200 via-orange-300 to-orange-500', text: 'text-black' },
  { label: 'Medianoche', class: 'bg-gradient-to-br from-indigo-900 via-purple-800 to-slate-900', text: 'text-white' },
  { label: 'Bosque', class: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-800', text: 'text-white' },
  { label: 'Océano', class: 'bg-gradient-to-br from-blue-600 via-cyan-600 to-sky-700', text: 'text-white' },
  { label: 'Baya', class: 'bg-gradient-to-br from-rose-500 via-pink-600 to-red-700', text: 'text-white' },
  { label: 'Noir', class: 'bg-gradient-to-br from-gray-800 via-gray-900 to-black', text: 'text-white' },
];

export const AddCardForm: React.FC<AddCardFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    holderName: '',
    last4: '',
    balance: '',
    type: CardType.DEBIT,
    network: CardNetwork.VISA,
    selectedGradient: 0
  });

  // Temporary card model for preview
  const previewCard: PaymentCardModel = {
    id: 'preview',
    type: formData.type,
    network: formData.network,
    last4: formData.last4.padEnd(4, '•'),
    holderName: formData.holderName || 'TU NOMBRE',
    balance: parseFloat(formData.balance) || 0,
    expiryDate: '12/29',
    cvv: '***',
    colorClass: GRADIENTS[formData.selectedGradient].class,
    textColor: GRADIENTS[formData.selectedGradient].text,
    transactions: [],
    isLocked: false
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.last4.length !== 4) return;

    const newCard: PaymentCardModel = {
      id: Math.random().toString(36).substr(2, 9),
      type: formData.type,
      network: formData.network,
      last4: formData.last4,
      holderName: formData.holderName.toUpperCase() || 'USUARIO',
      balance: parseFloat(formData.balance) || 0,
      expiryDate: '12/29', // Static for demo
      cvv: Math.floor(100 + Math.random() * 900).toString(),
      colorClass: GRADIENTS[formData.selectedGradient].class,
      textColor: GRADIENTS[formData.selectedGradient].text,
      transactions: [],
      isLocked: false
    };
    onSave(newCard);
  };

  const isFormValid = formData.last4.length === 4 && formData.holderName.length > 0;

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-24 pb-10 min-h-screen flex flex-col bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1"
      >
        <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-3xl text-black">Nueva <span className="italic text-gray-500">Tarjeta</span></h2>
            <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <X size={24} className="text-gray-900" />
            </button>
        </div>

        {/* Live Preview */}
        <div className="mb-8 transform transition-all duration-500">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 pl-1">Vista Previa</div>
            <div className="w-full aspect-[1.58/1] shadow-2xl rounded-2xl">
                <PaymentCard card={previewCard} showFullDetails={false} />
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Style Picker */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Estilo</label>
            <div className="grid grid-cols-6 gap-2">
              {GRADIENTS.map((g, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormData({...formData, selectedGradient: idx})}
                  className={`h-10 w-full rounded-full shadow-sm transition-transform ${g.class} ${formData.selectedGradient === idx ? 'ring-2 ring-offset-2 ring-black scale-110' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                  aria-label={g.label}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 text-right pt-1">{GRADIENTS[formData.selectedGradient].label}</p>
          </div>

          {/* Inputs Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Red</label>
              <div className="relative">
                <select 
                  value={formData.network}
                  onChange={(e) => setFormData({...formData, network: e.target.value as CardNetwork})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl appearance-none outline-none focus:ring-2 focus:ring-black font-medium text-sm text-gray-900"
                >
                  {Object.values(CardNetwork).map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16}/>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Tipo</label>
              <div className="relative">
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as CardType})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl appearance-none outline-none focus:ring-2 focus:ring-black font-medium text-sm text-gray-900"
                >
                  {Object.values(CardType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16}/>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Titular</label>
            <input 
                type="text" 
                placeholder="NOMBRE APELLIDO" 
                value={formData.holderName}
                onChange={(e) => setFormData({...formData, holderName: e.target.value})}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-black font-medium uppercase placeholder:normal-case text-gray-900 placeholder-gray-400"
            />
          </div>
             
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Últimos 4</label>
                <input 
                type="text" 
                maxLength={4}
                placeholder="0000" 
                value={formData.last4}
                onChange={(e) => setFormData({...formData, last4: e.target.value.replace(/\D/g, '')})}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-black font-mono text-center tracking-widest text-gray-900 placeholder-gray-400"
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-widest pl-1">Saldo Inicial</label>
                <input 
                type="number" 
                placeholder="0.00" 
                value={formData.balance}
                onChange={(e) => setFormData({...formData, balance: e.target.value})}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-black font-mono text-right text-gray-900 placeholder-gray-400"
                />
            </div>
          </div>

        </form>
      </motion.div>

      {/* Footer Actions */}
      <div className="mt-8">
          <button 
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`
                w-full py-4 rounded-2xl font-semibold text-lg tracking-wide shadow-xl flex items-center justify-center gap-2 transition-all duration-300
                ${isFormValid 
                    ? 'bg-black text-white hover:bg-gray-900 hover:scale-[1.02] shadow-black/20' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                }
            `}
          >
            {isFormValid ? <Check size={20} /> : null}
            <span>Agregar Tarjeta</span>
          </button>
          
          <button 
            onClick={onCancel}
            className="w-full mt-4 py-3 text-sm text-gray-500 font-medium hover:text-black transition-colors"
          >
            Cancelar Operación
          </button>
      </div>
    </div>
  );
};