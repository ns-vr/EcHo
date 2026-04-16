import React from 'react';
import { motion } from 'motion/react';
import { Dna, Target, Zap, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export const SustainabilityDNA = () => {
  return (
    <div className="w-full h-full glass-card p-6 flex flex-col gap-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white/90">Sustainability DNA</h3>
          <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Neural Decision Profile</p>
        </div>
        <Dna className="w-6 h-6 text-mint-green opacity-50" />
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                <span>Risk Tolerance</span>
                <span className="text-orion-blue">BALANCED [72%]</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '72%' }}
                    className="h-full bg-orion-blue"
                />
            </div>
        </div>

        <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                <span>Cost vs Sustainability</span>
                <span className="text-mint-green">SUSTAINABILITY-FIRST [88%]</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '88%' }}
                    className="h-full bg-mint-green"
                />
            </div>
        </div>

        <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                <span>Action Speed</span>
                <span className="text-amber-500">AGGRESSIVE [94%]</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '94%' }}
                    className="h-full bg-amber-500"
                />
            </div>
        </div>
      </div>

      <div className="p-4 bg-orion-blue/5 rounded-xl border border-orion-blue/20">
            <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-4 h-4 text-orion-blue" />
                <span className="text-xs font-bold text-white/80">Autonomous Logic Update</span>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed">
                Echo has adapted your command interface to prioritize "Aggressive Offsets" based on your high risk tolerance for innovation projects. 
            </p>
      </div>

      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-mint-green/10 rounded-full blur-2xl" />
    </div>
  );
};
