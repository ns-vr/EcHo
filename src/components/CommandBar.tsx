import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, X, Sparkles, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { processCommand } from '../services/aiService';

export const CommandBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [aiResult, setAiResult] = useState<{ insight: string; action: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleExecute = async () => {
    if (!query) return;
    setLoading(true);
    const result = await processCommand(query);
    setAiResult(result);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setAiResult(null);
      setQuery('');
    }
  }, [isOpen]);

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full h-12 glass-card flex items-center justify-between px-6 text-white/50 hover:text-white/80 transition-all hover:border-orion-blue/50 group"
        >
          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 group-hover:text-orion-blue transition-colors" />
            <span className="text-sm tracking-wide">Orion System Query...</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-50 text-[10px] font-mono">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl mx-4 overflow-hidden rounded-2xl border border-white/20 bg-echo-dark shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-gradient-to-r from-orion-blue/10 to-transparent">
                <Search className="w-5 h-5 text-orion-blue" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Ask Echo: 'Show cloud emissions vs budget' or 'Optimize London'"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleExecute()}
                  className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder:text-white/30"
                />
                {loading && (
                    <div className="w-5 h-5 border-2 border-orion-blue/30 border-t-orion-blue rounded-full animate-spin" />
                )}
              </div>

              <div className="p-4 min-h-[100px] max-h-[400px] overflow-y-auto">
                {aiResult ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-orion-blue/5 border border-orion-blue/20"
                  >
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-4 h-4 text-orion-blue" />
                        <span className="text-[10px] font-bold text-orion-blue uppercase tracking-[0.2em]">Neural Dispatch</span>
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed font-mono italic">
                        "{aiResult.insight}"
                    </p>
                    {aiResult.action !== 'NONE' && (
                        <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
                            <button className="px-3 py-1.5 glass-card border-mint-green/30 text-mint-green text-[10px] font-bold uppercase tracking-widest hover:bg-mint-green/10 transition-colors">
                                Trigger {aiResult.action.replace('_', ' ')}
                            </button>
                        </div>
                    )}
                  </motion.div>
                ) : query ? (
                  <div className="p-4 text-center text-white/20 text-xs uppercase tracking-widest font-mono">
                    Press Enter to query the neural grid
                  </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Cloud Analysis', desc: 'Scan VPC regions for drift' },
                            { label: 'Carbon Forecast', desc: 'Run 90-day predictive twin' },
                            { label: 'Relocation AI', desc: 'Optimize office node shifts' },
                            { label: 'API Vector', desc: 'Show secure access keys' }
                        ].map(item => (
                            <div key={item.label} className="p-4 glass-card border-white/5 bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer group transition-all">
                                <h6 className="text-xs font-bold text-white/70 group-hover:text-orion-blue transition-colors mb-1">{item.label}</h6>
                                <p className="text-[10px] text-white/30 font-mono italic">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                )}
              </div>
              
              <div className="p-3 bg-white/[0.02] border-t border-white/10 flex items-center justify-between text-[10px] text-white/30 uppercase tracking-tighter">
                <div className="flex gap-4">
                  <span>ESC to CLOSE</span>
                  <span>ENTER to EXECUTE</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-mint-green animate-pulse" />
                    AUTONOMOUS MODE ACTIVE
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandBar;
