import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export const EchoBot = ({ dailyTip }: { dailyTip?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTip, setShowTip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowTip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {showTip && dailyTip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-20 right-0 w-64 glass-card p-4 text-xs leading-relaxed text-mint-green shadow-lg"
          >
            <div className="flex items-center gap-2 mb-2 font-bold uppercase tracking-wider text-[10px] opacity-70">
              <Sparkles className="w-3 h-3" />
              Sustainability Directive
            </div>
            {dailyTip}
            <div className="absolute -bottom-2 right-6 w-4 h-4 glass-card border-none rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden",
          "bg-gradient-to-br from-orion-blue/20 to-mint-green/20 border border-white/20 backdrop-blur-md",
          "neon-glow-blue hover:neon-glow-green group"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orion-blue/40 to-mint-green/40 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Animated Rings */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80%] h-[80%] border border-white/10 rounded-full animate-spin-slow" />
            <div className="absolute w-[60%] h-[60%] border border-white/20 rounded-full animate-spin-reverse-slower" />
        </div>

        {isOpen ? (
          <X className="w-6 h-6 z-10 text-white" />
        ) : (
          <MessageSquare className="w-6 h-6 z-10 text-white" />
        )}
      </motion.button>
    </div>
  );
};

export default EchoBot;
