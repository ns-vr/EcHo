import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Globe, Wind, Zap, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';
import { GeoNode } from '../types';

const NODES: GeoNode[] = [
  { id: '1', name: 'London HQ', type: 'Office', coordinates: [40, 30], emissions: 45, efficiency: 82 },
  { id: '2', name: 'AWS-East-1', type: 'Data Center', coordinates: [30, 45], emissions: 120, efficiency: 94 },
  { id: '3', name: 'Bangalore Hub', type: 'Office', coordinates: [65, 55], emissions: 30, efficiency: 68 },
  { id: '4', name: 'Singapore DC', type: 'Data Center', coordinates: [75, 65], emissions: 85, efficiency: 91 },
];

export const LiveGeoIntelligence = () => {
  const [selectedNode, setSelectedNode] = useState<GeoNode | null>(NODES[0]);

  return (
    <div className="w-full h-full glass-card p-6 flex flex-col gap-6 relative overflow-hidden">
      <div className="flex items-center justify-between z-10">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white/90">Live Geo Intelligence</h3>
          <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Planetary Emission Grid v4.2</p>
        </div>
        <div className="flex gap-4">
           <div className="glass-card px-3 py-1.5 flex items-center gap-2 border-white/5">
              <Wind className="w-3 h-3 text-orion-blue" />
              <span className="text-[10px] font-bold text-white/60">GRID INTENSITY: OPTIMAL</span>
           </div>
        </div>
      </div>

      <div className="flex-1 relative bg-black/30 rounded-xl overflow-hidden border border-white/5">
         {/* Simplified World Map SVG */}
         <svg viewBox="0 0 100 100" className="w-full h-full opacity-20">
            <path 
                d="M10,40 Q20,35 30,40 T50,30 T70,45 T90,40" 
                fill="none" 
                stroke="white" 
                strokeWidth="0.5" 
                className="animate-pulse"
            />
            {/* Grid Lines */}
            <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.1" />
                </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
         </svg>

         {/* Nodes */}
         {NODES.map((node) => (
            <motion.div
                key={node.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute"
                style={{ left: `${node.coordinates[0]}%`, top: `${node.coordinates[1]}%` }}
            >
                <button
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                        "relative -translate-x-1/2 -translate-y-1/2 group transition-all",
                        selectedNode?.id === node.id ? "scale-125" : "hover:scale-110"
                    )}
                >
                    <div className={cn(
                        "w-4 h-4 rounded-full border-2 border-white/50 relative z-10",
                        node.type === 'Data Center' ? "bg-orion-blue neon-glow-blue" : "bg-mint-green neon-glow-green"
                    )}>
                        <div className="absolute inset-x-0 -bottom-1 w-full h-full scale-150 animate-ping opacity-30 bg-inherit rounded-full" />
                    </div>
                </button>
            </motion.div>
         ))}

         {/* Node Details Overlay */}
         <AnimatePresence>
            {selectedNode && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute top-4 right-4 w-64 glass-card p-4 border-orion-blue/20 bg-black/80 shadow-2xl z-20"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-orion-blue uppercase tracking-widest">{selectedNode.type}</span>
                        <Terminal className="w-3 h-3 text-white/20" />
                    </div>
                    <h4 className="text-xl font-bold mb-1">{selectedNode.name}</h4>
                    <div className="space-y-3 mt-4">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-white/40">Load Efficiency</span>
                            <span className="font-mono text-mint-green font-bold">{selectedNode.efficiency}%</span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${selectedNode.efficiency}%` }}
                                className="h-full bg-mint-green"
                            />
                        </div>
                        <div className="flex justify-between items-center text-xs pt-2">
                            <span className="text-white/40">Real-time CO2e</span>
                            <span className="font-mono text-orion-blue font-bold tracking-tighter">{selectedNode.emissions} KG/H</span>
                        </div>
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-white/10">
                        <p className="text-[10px] text-white/40 leading-relaxed italic">
                            {selectedNode.efficiency < 70 
                              ? "AI SUGGESTION: Shift workloads to AWS-East-1 (Renewable mix +14%)" 
                              : "STATUS: Resilient. System operating within sustainability threshold."}
                        </p>
                    </div>
                </motion.div>
            )}
         </AnimatePresence>
      </div>

      {/* Ticker Bar */}
      <div className="z-10 h-8 flex items-center gap-6 overflow-hidden border-t border-white/5 pt-4">
         <span className="text-[10px] font-bold text-mint-green whitespace-nowrap">LIVE TELEMETRY:</span>
         <div className="flex gap-12 animate-marquee whitespace-nowrap">
            <span className="text-[10px] text-white/30 font-mono">ET-01 [ACTIVE]</span>
            <span className="text-[10px] text-white/30 font-mono">SIN-04 [PENDING OPTIMIZATION]</span>
            <span className="text-[10px] text-white/30 font-mono">LDN-HQ [SOLAR OVERRIDE ACTIVE]</span>
            <span className="text-[10px] text-white/30 font-mono">BGL-03 [GRID LOAD HIGH]</span>
            <span className="text-[10px] text-white/30 font-mono">SYSTEM INTEGRITY [STABLE]</span>
         </div>
      </div>
    </div>
  );
};
