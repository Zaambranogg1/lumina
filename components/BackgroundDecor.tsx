import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BackgroundDecorProps {
  text: string;
}

export const BackgroundDecor: React.FC<BackgroundDecorProps> = ({ text }) => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        <motion.h1 
          key={text}
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 0.06, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 1.1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute font-serif text-[25vw] leading-none text-black text-center whitespace-nowrap select-none"
        >
          {text}
        </motion.h1>
      </AnimatePresence>
      
      {/* Subtle Gradient Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-200/20 blur-3xl mix-blend-multiply" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-pink-100/30 blur-3xl mix-blend-multiply" />
    </div>
  );
};