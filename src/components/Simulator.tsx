import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Activity, TrendingDown, Target, Sparkles, Box, Check, Shield } from 'lucide-react';
import { cn } from '../lib/utils';
import { SimulationBlock, UserRole } from '../types';
import { generateSustainabilitySummary } from '../services/aiService';

const ACTION_BLOCKS: SimulationBlock[] = [
  { id: 'solar', name: 'Switch to Solar', impactTypeColor: 'text-amber-400', carbonReduction: 45, costSaving: 12 },
  { id: 'optimized-region', name: 'Optimize Region', impactTypeColor: 'text-orion-blue', carbonReduction: 18, costSaving: 25 },
  { id: 'travel-cut', name: 'Reduce Travel 20%', impactTypeColor: 'text-mint-green', carbonReduction: 30, costSaving: 40 },
  { id: 'water-recycling', name: 'Water Recovery', impactTypeColor: 'text-blue-300', carbonReduction: 5, costSaving: 8 },
];

export const Simulator = ({ role }: { role: UserRole }) => {
  const [activeActions, setActiveActions] = useState<SimulationBlock[]>([]);
  const [calculating, setCalculating] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const toggleAction = (action: SimulationBlock) => {
    if (activeActions.find(a => a.id === action.id)) {
      setActiveActions(activeActions.filter(a => a.id !== action.id));
    } else {
      setActiveActions([...activeActions, action]);
    }
  };

  useEffect(() => {
    if (activeActions.length > 0) {
      setCalculating(true);
      const updateAI = async () => {
        const summary = await generateSustainabilitySummary(activeActions.map(a => a.name));
        setAiSummary(summary || null);
        setCalculating(false);
      };
      const timer = setTimeout(updateAI, 600);
      return () => clearTimeout(timer);
    } else {
        setAiSummary(null);
    }
  }, [activeActions]);

  const totalCarbon = activeActions.reduce((acc, curr) => acc + curr.carbonReduction, 0);
  const totalCost = activeActions.reduce((acc, curr) => acc + curr.costSaving, 0);

  return (
    <div className="w-full h-full glass-card p-6 flex flex-col gap-6 relative overflow-hidden">
      {/* Role specific accent */}
      <div className="absolute top-0 right-0 p-2 opacity-10">
          <Shield className={cn("w-12 h-12", role === 'Founder' ? 'text-amber-400' : 'text-orion-blue')} />
      </div>

      <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white/90">Predictive Simulator</h3>
              <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Sandbox // {role?.toUpperCase()}</p>
            </div>
            <div className="flex gap-2">
                <motion.div 
                    animate={calculating ? { opacity: [0.5, 1, 0.5] } : {}}
                    className="glass-card px-4 py-2 border-mint-green/30 text-mint-green text-sm font-bold flex items-center gap-2"
                >
                    <TrendingDown className="w-4 h-4" />
                    -{totalCarbon}% Carbon
                </motion.div>
                <div className="hidden sm:flex glass-card px-4 py-2 border-orion-blue/30 text-orion-blue text-sm font-bold items-center gap-2">
                    <Activity className="w-4 h-4" />
                    +${totalCost}k
                </div>
            </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {ACTION_BLOCKS.map((action) => {
          const isActive = activeActions.find(a => a.id === action.id);
          return (
            <motion.button
              key={action.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleAction(action)}
              className={cn(
                "p-4 glass-card text-left transition-all relative overflow-hidden group border-white/5",
                isActive ? "border-mint-green/50 bg-mint-green/10" : "hover:border-white/20"
              )}
            >
              <div className="relative z-10">
                <Box className={cn("w-5 h-5 mb-3 transition-colors", isActive ? "text-mint-green" : action.impactTypeColor)} />
                <h5 className="text-[10px] font-bold uppercase tracking-wide mb-1 opacity-80">{action.name}</h5>
                <p className="text-[9px] text-white/30 font-mono">-{action.carbonReduction}% CO2e</p>
              </div>
              {isActive && (
                <div className="absolute top-2 right-2">
                  <Check className="w-3 h-3 text-mint-green" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="flex-1 glass-card border-white/5 bg-black/40 p-4 relative overflow-hidden flex flex-col min-h-[140px]">
        <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">AI Dispatch</span>
            <Sparkles className="w-3 h-3 text-orion-blue" />
        </div>

        <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
                {calculating ? (
                   <motion.div 
                     key="loading"
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     className="space-y-2"
                   >
                      <div className="h-2 w-full bg-white/5 rounded animate-pulse" />
                      <div className="h-2 w-2/3 bg-white/5 rounded animate-pulse" />
                   </motion.div> 
                ) : aiSummary ? (
                    <motion.div
                        key="summary"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs leading-relaxed text-white/60 italic font-mono border-l-2 border-orion-blue pl-3"
                    >
                        "{aiSummary}"
                    </motion.div>
                ) : (
                    <div className="text-center opacity-20">
                        <p className="text-[10px] uppercase tracking-widest font-bold">Awaiting Sandbox Directives</p>
                    </div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
