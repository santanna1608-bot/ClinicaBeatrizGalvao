'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/5521967630388"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#D7AB96] text-white rounded-full flex items-center justify-center shadow-[0_12px_40px_-8px_rgba(215,171,150,0.5)] border-4 border-white group"
      aria-label="Falar no WhatsApp"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      >
        <MessageCircle size={28} fill="currentColor" />
      </motion.div>
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 px-4 py-2 bg-white text-stone-900 text-xs font-bold uppercase tracking-widest rounded-xl shadow-xl border border-stone-100 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap translate-x-4 group-hover:translate-x-0">
        Agende sua Consulta
      </span>
    </motion.a>
  );
}
