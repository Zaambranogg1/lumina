import React, { useState, useEffect } from 'react';
import { MOCK_CARDS } from './constants';
import { AppView, PaymentCardModel } from './types';
import { AppHeader } from './components/AppHeader';
import { BackgroundDecor } from './components/BackgroundDecor';
import { CardDeck } from './components/CardDeck';
import { BottomActionBar } from './components/BottomActionBar';
import { AddCardForm } from './components/AddCardForm';
import { DashboardView } from './components/DashboardView';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<AppView>('STACK');
  // Initialize cards state with MOCK_CARDS to allow mutation (deletion)
  const [cards, setCards] = useState<PaymentCardModel[]>(MOCK_CARDS);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  // Set initial active card safely
  useEffect(() => {
    if (cards.length > 0 && !activeCardId) {
        setActiveCardId(cards[0].id);
    }
  }, [cards, activeCardId]);

  const handleCardSelect = (id: string) => {
    if (activeCardId === id && viewMode === 'STACK') {
        // Double tap on stack view opens detail
        setViewMode('DETAIL');
    } else {
        setActiveCardId(id);
    }
  };

  // Update active ID without triggering navigation (for scroll spy)
  const handleScrollFocus = (id: string) => {
    if (viewMode === 'STACK') {
        setActiveCardId(id);
    }
  };

  const handleBack = () => {
    setViewMode('STACK');
  };

  const handleDeleteCard = (id: string) => {
    const newCards = cards.filter(c => c.id !== id);
    setCards(newCards);
    
    // If we deleted the active card, select the first one available
    if (activeCardId === id && newCards.length > 0) {
        setActiveCardId(newCards[0].id);
    }
  };

  const handleAddCard = (newCard: PaymentCardModel) => {
    setCards([...cards, newCard]);
    setActiveCardId(newCard.id);
    setViewMode('STACK');
  };

  const activeCard = cards.find(c => c.id === activeCardId) || cards[0];
  
  // Determine background text based on active card type or view mode
  let bgText = 'Vacío';
  if (viewMode === 'ADD_CARD') bgText = 'Nueva';
  else if (viewMode === 'DASHBOARD') bgText = 'Macro';
  else if (activeCard) bgText = activeCard.type;

  return (
    // Removed overflow-hidden to allow native scrolling
    <div className="min-h-screen w-full bg-white relative selection:bg-pink-200 selection:text-pink-900">
      <AppHeader onDashboardClick={() => setViewMode(viewMode === 'DASHBOARD' ? 'STACK' : 'DASHBOARD')} />
      
      <BackgroundDecor text={bgText} />
      
      <main className="relative z-10 min-h-screen w-full">
           {viewMode === 'ADD_CARD' ? (
              <AddCardForm onSave={handleAddCard} onCancel={handleBack} />
           ) : viewMode === 'DASHBOARD' ? (
              <DashboardView cards={cards} />
           ) : cards.length > 0 ? (
               <CardDeck 
                 cards={cards}
                 activeCardId={activeCardId || ''}
                 onCardSelect={handleCardSelect}
                 onScrollFocus={handleScrollFocus}
                 onDeleteCard={handleDeleteCard}
                 viewMode={viewMode as 'STACK' | 'DETAIL'}
               />
           ) : (
               <div className="flex items-center justify-center h-screen w-full text-gray-400 font-serif italic">
                   No hay tarjetas en la billetera.
               </div>
           )}
      </main>

      {viewMode !== 'ADD_CARD' && viewMode !== 'DASHBOARD' && (
        <BottomActionBar 
            currentView={viewMode} 
            onBack={handleBack}
            onConfirm={() => console.log("Action Confirmed")}
            onAdd={() => setViewMode('ADD_CARD')}
        />
      )}
    </div>
  );
};

export default App;