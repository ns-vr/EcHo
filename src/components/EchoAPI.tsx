import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Copy, Check, Key, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

export const EchoAPI = () => {
  const [copied, setCopied] = useState(false);
  const apiKey = "echo_live_7x92_kL12_mN81_pQ02_sT01";

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({
        source: "logistics",
        emissions: 120,
        cost: 5000
    }, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full glass-card p-6 flex flex-col gap-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white/90">Neural Connector</h3>
          <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Autonomous API & SDK</p>
        </div>
        <Code className="w-6 h-6 text-orion-blue opacity-50" />
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest pl-1 flex items-center gap-2">
                <Key className="w-3 h-3" /> API VECTOR KEY
            </label>
            <div className="flex gap-2">
                <div className="flex-1 bg-black/40 border border-white/5 rounded-lg px-4 py-3 font-mono text-xs text-orion-blue overflow-hidden text-ellipsis whitespace-nowrap">
                    {apiKey}
                </div>
                <button className="p-3 glass-card hover:border-orion-blue transition-all">
                    <Copy className="w-4 h-4 text-white/40" />
                </button>
            </div>
        </div>

        <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest pl-1">Emissions Sink Pattern (POST)</label>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-orion-blue/20 text-orion-blue text-[10px] font-bold">
                    JSON/SECURE
                </div>
            </div>
            <div className="relative group">
                <pre className="bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-mint-green/80 overflow-x-auto">
{`POST /carbon-report
{
  "source": "logistics",
  "emissions": 120,
  "cost": 5000
}`}
                </pre>
                <button 
                    onClick={handleCopy}
                    className="absolute top-3 right-3 p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                >
                    {copied ? <Check className="w-3 h-3 text-mint-green" /> : <Copy className="w-3 h-3 text-white/40" />}
                </button>
            </div>
        </div>
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between">
           <div className="flex items-center gap-2 text-[10px] font-bold text-white/30">
               <Globe className="w-3 h-3" /> GLOBAL ENDPOINT
           </div>
           <span className="text-[10px] font-mono text-orion-blue underline cursor-pointer hover:text-white transition-colors">QUERY DOCUMENTATION →</span>
      </div>
    </div>
  );
};
