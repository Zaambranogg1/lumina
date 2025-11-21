import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { PaymentCardModel } from '../types';
import { PaymentCard } from './PaymentCard';
import { TransactionHistory } from './TransactionHistory';
import { Lock, Unlock, Trash2 } from 'lucide-react';

interface CardDeckProps {
  cards: PaymentCardModel[];
  activeCardId: string | null;
  onCardSelect: (id: string) => void;
  onScrollFocus?: (id: string) => void;
  onDeleteCard?: (id: string) => void;
  viewMode: 'STACK' | 'DETAIL';
}

interface SwipeableCardProps {
  card: PaymentCardModel;
  index: number;
  totalCards: number;
  onSelect: (id: string) => void;
  onScrollFocus?: (id: string) => void;
  onDelete?: (id: string) => void;
}

// Sub-component to handle individual drag logic and performance
const SwipeableCard: React.FC<SwipeableCardProps> = ({ 
    card, 
    index, 
    totalCards,
    onSelect, 
    onScrollFocus, 
    onDelete 
}) => {
    const x = useMotionValue(0);
    // Transform x value to opacity/scale for the trash icon
    const trashOpacity = useTransform(x, [-100, -50], [1, 0]);
    const trashScale = useTransform(x, [-150, -50], [1.2, 0.8]);
    
    // IMPROVED: Increased spacing to show more of the card header and allow for 3D tilt
    const stickyTop = 120 + (index * 70); 

    const handleDragEnd = (_: any, info: any) => {
        // Threshold to trigger delete
        if (info.offset.x < -100 && onDelete) {
            onDelete(card.id);
        }
    };

    return (
        <motion.div
            layoutId={`card-container-${card.id}`}
            className="sticky origin-top w-full perspective-container"
            style={{ 
                top: stickyTop,
                zIndex: index + 10,
                // Adjusted margin to ensure natural scroll feel with 3D tilt
                marginBottom: '220px' 
            }}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden' }}
            viewport={{ amount: 0.1, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
            onViewportEnter={() => onScrollFocus && onScrollFocus(card.id)}
        >
            {/* Container for Swipe functionality */}
            <div className="relative w-full">
                
                {/* Background Layer (Trash Icon) - Visible when swiping left */}
                <div className="absolute inset-0 rounded-2xl bg-red-500 flex items-center justify-end pr-8 shadow-inner transform scale-95 origin-top aspect-[1.58/1]">
                    <motion.div style={{ opacity: trashOpacity, scale: trashScale }}>
                        <Trash2 color="white" size={32} />
                    </motion.div>
                </div>

                {/* Foreground Layer (The Card) */}
                <motion.div 
                    style={{ 
                        x, 
                        touchAction: "pan-y",
                        // 3D Transform Properties
                        rotateX: 15, 
                        scale: 1,
                        y: 0,
                        transformPerspective: 1000,
                        transformOrigin: "top center"
                    }} 
                    whileHover={{ 
                        scale: 1.05, 
                        rotateX: 0, // Flatten on hover
                        y: -40, // Lift up
                        zIndex: 100,
                        boxShadow: "0px 30px 60px -15px rgba(0,0,0,0.4)",
                        transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }} // "Rubber band" effect unless we delete
                    dragElastic={{ left: 0.5, right: 0.05 }} // Harder to drag right, easier to drag left
                    onDragEnd={handleDragEnd}
                    onClick={() => onSelect(card.id)}
                    className="relative cursor-pointer rounded-2xl bg-white transition-shadow duration-300 aspect-[1.58/1]"
                >
                    {/* IMPROVED: Deeper, diffused shadow for pronounced depth effect */}
                    <div className="absolute inset-0 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] pointer-events-none" />
                    <PaymentCard card={card} showFullDetails={false} />
                </motion.div>
            </div>
        </motion.div>
    );
};

export const CardDeck: React.FC<CardDeckProps> = ({ cards, activeCardId, onCardSelect, onScrollFocus, onDeleteCard, viewMode }) => {
  
  // Detail view state controls
  const [isFrozen, setIsFrozen] = useState(false);
  const [slideDirection, setSlideDirection] = useState(0);

  // Reset local state when card changes (except direction, which drives animation)
  useEffect(() => {
    if (activeCardId) {
      const card = cards.find(c => c.id === activeCardId);
      if (card) setIsFrozen(card.isLocked);
    }
  }, [activeCardId, cards]);

  const activeIndex = cards.findIndex(c => c.id === activeCardId);
  const activeCard = cards[activeIndex] || cards[0];

  // --- Swipe Logic for Detail View ---
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDetailDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
        // Swipe Left -> Go to Next
        if (activeIndex < cards.length - 1) {
            setSlideDirection(1);
            onCardSelect(cards[activeIndex + 1].id);
        }
    } else if (swipe > swipeConfidenceThreshold) {
        // Swipe Right -> Go to Prev
        if (activeIndex > 0) {
            setSlideDirection(-1);
            onCardSelect(cards[activeIndex - 1].id);
        }
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "105%" : "-105%", // Percentages ensure it clears container width completely
      opacity: 0,
      scale: 0.9,
      zIndex: 0,
      position: 'absolute' as const
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      position: 'absolute' as const,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "105%" : "-105%", // Percentages ensure it clears container width completely
      opacity: 0,
      scale: 0.9,
      position: 'absolute' as const,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 }
      }
    })
  };

  // -- RENDER DETAIL VIEW --
  if (viewMode === 'DETAIL') {
    return (
      <div className="w-full max-w-md mx-auto px-4 pt-32 pb-32 overflow-hidden flex flex-col">
        
        {/* Carousel Container */}
        <div className="relative w-full aspect-[1.58/1] mb-8 self-center flex justify-center">
            <AnimatePresence initial={false} custom={slideDirection} mode="sync">
                <motion.div
                    key={activeCard.id}
                    custom={slideDirection}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    layoutId={`card-container-${activeCard.id}`} // Maintains stack-to-detail pop
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={handleDetailDragEnd}
                    className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing shadow-2xl rounded-2xl"
                    style={{ touchAction: "pan-y" }}
                >
                    <PaymentCard card={{...activeCard, isLocked: isFrozen}} showFullDetails={true} />
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mb-8">
            {cards.map((_, idx) => (
                <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'bg-black w-6' : 'bg-gray-200 w-1.5'}`}
                />
            ))}
        </div>

        {/* Content below card (Transactions & Actions) */}
        <motion.div 
            key={activeCard.id} // Trigger fade animation on card switch
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
        >
            {/* Quick Actions */}
            <div className="flex justify-center gap-4 mb-6">
                <button 
                    onClick={() => setIsFrozen(!isFrozen)}
                    className={`w-full p-4 rounded-2xl shadow-sm border flex flex-col items-center justify-center gap-2 transition-all ${isFrozen ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white border-gray-100'}`}
                >
                    {isFrozen ? <Lock size={20} /> : <Unlock size={20} />}
                    <span className="text-xs font-medium uppercase tracking-wide">{isFrozen ? 'Desbloquear' : 'Congelar'}</span>
                </button>
            </div>

            <div className="text-center mb-4">
                 <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Toca para ver detalles</p>
            </div>

            <TransactionHistory transactions={activeCard.transactions} />
        </motion.div>
      </div>
    );
  }

  // -- RENDER STACK VIEW (SCROLLABLE) --
  return (
    <div className="w-full max-w-md mx-auto px-4 pt-28 pb-40 flex flex-col gap-4 min-h-[150vh]">
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-center mb-4 sticky top-10 z-0 pointer-events-none"
      >
          <h2 className="font-serif text-4xl mb-2 mix-blend-darken text-black">Tu <span className="italic text-gray-700">Billetera</span></h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Desliza para seleccionar</p>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {cards.map((card, index) => (
            <SwipeableCard 
                key={card.id}
                index={index}
                totalCards={cards.length}
                card={card}
                onSelect={onCardSelect}
                onScrollFocus={onScrollFocus}
                onDelete={onDeleteCard}
            />
        ))}
      </AnimatePresence>
    </div>
  );
};