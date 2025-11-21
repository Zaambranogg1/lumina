
import React, { useState } from 'react';
import { PaymentCardModel, CardNetwork } from '../types';
import { Wifi, Lock, Eye, Fingerprint } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PaymentCardProps {
  card: PaymentCardModel;
  showFullDetails?: boolean;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ card, showFullDetails = false }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCVV, setShowCVV] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleFlip = (e: React.MouseEvent) => {
    if (showFullDetails) {
      e.stopPropagation();
      setIsFlipped(!isFlipped);
      // Reset CVV state when flipping back
      if (isFlipped) setShowCVV(false);
    }
  };

  const handleRevealCVV = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showCVV) return;

    setIsAuthenticating(true);
    
    // Simulate Biometric Delay
    setTimeout(() => {
      setIsAuthenticating(false);
      setShowCVV(true);
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        setShowCVV(false);
      }, 5000);
    }, 800);
  };

  const getNetworkLogo = (network: CardNetwork) => {
    switch (network) {
      case CardNetwork.VISA: 
        return (
           <svg viewBox="0 0 90 28" className="h-6 w-auto">
              <path fill="currentColor" d="M33.3,27.8L21.9,0.7h-8l-5.3,20.8L3.8,2.2C3.4,0.8,2.1,0.7,0,0.7v0h0.1c8.4,0,13,4.5,14.3,11.6 l3.6,15.6H33.3z M64.7,18.8c0.1-7.4-10.5-7.8-10.4-11.1c0-1,1-2,3.2-2.2c1.1-0.1,4.2,0.2,5.7,1l1-4.6c-1.4-0.5-3.8-0.9-6.1-0.9 c-6.5,0-11.1,3.4-11.2,8.3c-0.1,3.6,3.2,5.6,5.7,6.8c2.6,1.3,3.4,2.1,3.4,3.2c0,1.7-2.1,2.5-4,2.5c-2.3,0-5.1-0.5-6.6-1.2 l-1,4.8c1.5,0.7,4.3,1.2,7.2,1.3C59.3,26.6,64.6,23.1,64.7,18.8z M83.9,18.9c0.7-1.9,3.5-9.4,3.5-9.4l-2.9-1.5L80,15.8L74,0.7 h-8.5l12.3,26.4L83.9,18.9z M49.6,0.7H42l-5.5,26.4h7.7L49.6,0.7z" />
           </svg>
        );
      case CardNetwork.MASTERCARD: 
        return (
           <svg viewBox="0 0 38 24" className="h-8 w-auto">
                <path fill="#EB001B" d="M13.8,12c0,4.2,2.1,7.9,5.3,10.3c-2.2,1.1-4.7,1.7-7.3,1.7C5.3,24,0,18.6,0,12S5.3,0,11.8,0c2.6,0,5.1,0.6,7.3,1.7 C15.8,4.1,13.8,7.8,13.8,12z" />
                <path fill="#F79E1B" d="M38,12c0,6.6-5.3,12-11.8,12c-2.6,0-5.1-0.6-7.3-1.7c3.2-2.4,5.3-6.1,5.3-10.3S22.1,4.1,18.9,1.7 C21.1,0.6,23.6,0,26.2,0C32.7,0,38,5.4,38,12z" />
                <path fill="#FF5F00" d="M24.2,12c0-4.2-2.1-7.9-5.3-10.3C15.8,4.1,13.8,7.8,13.8,12s2.1,7.9,5.3,10.3C22.1,19.9,24.2,16.2,24.2,12z" />
           </svg>
        );
      case CardNetwork.AMEX: 
        return (
           <svg viewBox="0 0 40 40" className="h-8 w-auto">
             <path fill="#006FCF" d="M4.8,0h30.5c2.6,0,4.8,2.2,4.8,4.8v30.5c0,2.6-2.2,4.8-4.8,4.8H4.8C2.2,40,0,37.8,0,35.2V4.8C0,2.2,2.2,0,4.8,0z"/>
             <path fill="white" transform="scale(0.8) translate(5, 15)" d="M12.7,4.6h3.7l-1.8,4.2L12.7,4.6z M20.1,12h-7l0.9-2.1h5.3L20.1,12z M19.7,12.9h-7.4l1.9-4.5h-4l5.7-13.2h6L19.7,12.9z M31.2,4.6h2.5v-4h5v9.3h-5V6.8h-2.5V12H28V0.6h3.2V4.6z M49.2,0.6v2h-4.8v2.4H48v2h-3.6v2.8h4.9v2H42V0.6H49.2z M12.6,18.6h2.5l-1.1,1.4L12.6,18.6z M8.7,18.6H12l1.5-1.9l1.5,1.9h3.4l-3.1-3.9l2.6-3.2h-3.3l-1.2,1.5l-1.1-1.5H9l2.6,3.2L8.7,18.6z M26.3,18.6h2.9l0.3-0.9h2.3l0.3,0.9h3l-2.9-7.1h-3L26.3,18.6z M30.1,15.8h1.1l-0.5-1.6L30.1,15.8z M49.2,13.5v-2h-4.7v2H49.2z M42,18.6h2.5v-3.3h3.6c1.4,0,2.1-0.5,2.1-1.7c0-0.9-0.5-1.3-1.1-1.5c0.5-0.2,0.9-0.6,0.9-1.3c0-1-0.7-1.5-1.9-1.5H42V18.6z M46.9,14.1c0,0.4-0.2,0.6-0.7,0.6h-1.7v-1.3h1.7C46.7,13.4,46.9,13.6,46.9,14.1z M44.5,10.9h1.4c0.5,0,0.7,0.2,0.7,0.5s-0.2,0.5-0.7,0.5h-1.4V10.9z"/>
           </svg>
        );
      case CardNetwork.APPLE_PAY:
        return (
             <svg viewBox="0 0 50 20" className="h-6 w-auto fill-current">
                <path d="M8.15 8.54c-.02-2.26 1.85-3.35 1.94-3.39-1.06-1.54-2.69-1.75-3.27-1.77-1.38-.14-2.7.8-3.4.8-.71 0-1.77-.78-2.92-.76-1.5.02-2.89.88-3.67 2.22-1.56 2.71-.4 6.71 1.12 8.91.74 1.08 1.63 2.28 2.79 2.25 1.12-.04 1.54-.72 2.89-.72 1.35 0 1.73.72 2.91.7 1.21-.02 1.97-1.1 2.71-2.18.86-1.24 1.21-2.44 1.22-2.51-.03-.03-2.33-.9-2.33-3.55M6.28 3.33c.62-.73 1.03-1.76.91-2.78-.89.04-1.96.58-2.6 1.33-.57.66-1.07 1.73-.94 2.75.99.08 1.99-.57 2.62-1.3" />
                <path d="M20.6 7.1h-2.8V17h2.7v-3.8h2.2c2.7 0 4.5-1.4 4.5-4.2s-1.6-4.1-3.8-4.1h-2.8v2.2h2.4c1.3 0 2.2 0.6 2.2 1.9s-0.9 2-2.3 2h-2.3V7.1z M36.2 13.8h-0.1c-0.5 0.7-1.3 1.3-2.5 1.3c-2 0-3.3-1.4-3.3-3.3c0-2 1.6-3.3 3.9-3.3c1 0 1.8 0.3 2.1 0.5v-0.4c0-1-0.8-1.7-2.1-1.7c-0.9 0-1.8 0.4-2.4 0.8l-0.6-1.6c0.8-0.5 2.1-1 3.4-1c2.8 0 4.2 1.6 4.2 4v6.1h-2.4V13.8z M34 13.2c-0.4-0.3-0.9-0.5-1.6-0.5c-1 0-1.7 0.6-1.7 1.5s0.7 1.5 1.6 1.5c1 0 1.7-0.7 1.7-1.7V13.2z M42.7 7.1l-3.1 8.8l-0.6 1.7c-0.4 1-1.1 1.6-2.1 1.6c-0.5 0-0.9-0.1-1.3-0.3l0.6-1.9c0.2 0.1 0.4 0.1 0.6 0.1c0.4 0 0.6-0.2 0.8-0.6l0.3-0.7l-3.2-8.6h2.6l1.9 5.6l1.8-5.6H42.7z" />
             </svg>
        );
      default: return <span className="font-bold tracking-widest uppercase">CARD</span>;
    }
  };

  return (
    <div className="relative w-full h-full" style={{ perspective: '1000px' }}>
      <motion.div
        className="w-full h-full relative"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        onClick={handleFlip}
      >
        {/* FRONT FACE */}
        <div 
            className={`
                absolute inset-0 w-full h-full rounded-2xl p-6 shadow-2xl 
                flex flex-col justify-between overflow-hidden 
                ${card.colorClass} ${card.textColor}
            `}
            style={{ backfaceVisibility: 'hidden' }}
        >
            {/* Shimmer Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none mix-blend-overlay" />
            
            {/* Top Row */}
            <div className="flex justify-between items-start z-10">
                <div className="text-sm font-medium tracking-wide opacity-90 capitalize">
                    {card.type}
                </div>
                
                <div className="flex items-center gap-3">
                {card.isLocked && <Lock size={16} className="opacity-80" />}
                {getNetworkLogo(card.network)}
                </div>
            </div>

            {/* Chip Image Simulation */}
            <div className="w-10 h-8 rounded bg-yellow-200/40 border border-yellow-400/50 relative mt-2 mb-auto">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-yellow-600/30"></div>
                <div className="absolute left-1/2 top-0 h-full w-[1px] bg-yellow-600/30"></div>
                <div className="absolute inset-2 border border-yellow-600/30 rounded-sm"></div>
            </div>

            {/* Bottom Details */}
            <div className="z-10 mt-4">
                {showFullDetails ? (
                    <div className="space-y-1">
                        <div className="text-3xl font-serif font-medium tracking-tight">
                        ${card.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                        <div className="flex justify-between items-end mt-4">
                        <div className="font-mono text-lg tracking-widest opacity-90">
                            •••• •••• •••• {card.last4}
                        </div>
                        <Wifi className="rotate-90 opacity-80" size={24} />
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-between items-end">
                        <div className="font-mono text-xl tracking-widest opacity-80">
                            •••• {card.last4}
                        </div>
                        <Wifi className="rotate-90 opacity-80" size={20} />
                    </div>
                )}
            </div>
        </div>

        {/* BACK FACE (Sensitive Data) */}
        <div 
            className={`
                absolute inset-0 w-full h-full rounded-2xl shadow-2xl overflow-hidden
                ${card.colorClass} ${card.textColor}
            `}
            style={{ 
                backfaceVisibility: 'hidden', 
                transform: 'rotateY(180deg)' 
            }}
        >
             {/* Dark overlay to distinguish back */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
            
            {/* Magnetic Stripe */}
            <div className="w-full h-12 bg-black/80 mt-6 relative z-10" />

            {/* Signature Strip & CVV */}
            <div className="px-6 mt-4 relative z-10 flex items-center gap-4">
                <div className="flex-1 h-10 bg-white/90 rounded flex items-center px-3 overflow-hidden">
                    <div className="font-serif italic text-black/60 text-sm transform -rotate-2 translate-y-1 decoration-wavy select-none">
                        {card.holderName}
                    </div>
                </div>
                
                {/* Interactive CVV Box */}
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRevealCVV}
                  disabled={showCVV || isAuthenticating}
                  className="w-16 h-10 border-2 border-white/30 rounded flex items-center justify-center bg-white/10 backdrop-blur-sm overflow-hidden relative"
                >
                    <AnimatePresence mode="wait">
                      {isAuthenticating ? (
                         <motion.div
                            key="scanning"
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-green-500/20 flex items-center justify-center"
                         >
                            <Fingerprint size={20} className="animate-pulse text-white" />
                         </motion.div>
                      ) : showCVV ? (
                        <motion.span 
                          key="code"
                          initial={{ y: 10, opacity: 0 }} 
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -10, opacity: 0 }}
                          className="font-mono font-bold text-lg"
                        >
                          {card.cvv}
                        </motion.span>
                      ) : (
                        <motion.div
                          key="hidden"
                          initial={{ scale: 0.8, opacity: 0 }} 
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Eye size={16} className="opacity-80" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                </motion.button>
            </div>

            {/* Full Card Details */}
            <div className="px-6 mt-auto mb-6 relative z-10 grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <p className="text-[9px] uppercase opacity-70 mb-0.5">Número</p>
                    <p className="font-mono text-sm tracking-widest break-all">
                        4520 1234 5678 {card.last4}
                    </p>
                </div>
                <div>
                    <p className="text-[9px] uppercase opacity-70 mb-0.5">Vence</p>
                    <p className="font-mono text-sm">{card.expiryDate}</p>
                </div>
                 <div className="text-right">
                    <p className="text-[9px] uppercase opacity-70 mb-0.5">Seguridad</p>
                    <p className="font-mono text-sm uppercase flex items-center justify-end gap-1">
                       {showCVV ? <span className="text-red-200 text-[9px]">VISIBLE</span> : 'AES-256'}
                    </p>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};
