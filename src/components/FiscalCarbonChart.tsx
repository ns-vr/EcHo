import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'motion/react';

const data = [
  { month: 'Jan', spend: 4000, carbon: 2400 },
  { month: 'Feb', spend: 3000, carbon: 1398 },
  { month: 'Mar', spend: 2000, carbon: 8800 },
  { month: 'Apr', spend: 2780, carbon: 3908 },
  { month: 'May', spend: 1890, carbon: 4800 },
  { month: 'Jun', spend: 2390, carbon: 3800 },
  { month: 'Jul', spend: 3490, carbon: 4300 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-4 border border-white/20">
        <p className="text-xs font-bold text-white/50 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-sm font-medium text-orion-blue flex justify-between gap-8">
            <span>Fiscal Spend:</span>
            <span>${payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm font-medium text-mint-green flex justify-between gap-8">
            <span>Carbon Index:</span>
            <span>{payload[1].value} kg</span>
          </p>
        </div>
        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="text-[10px] text-white/40 leading-tight">
            <span className="text-orion-blue font-bold">INSIGHT:</span> Efficiency dip detected in Q1 Cloud workloads. Recommend regional reallocation.
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export const FiscalCarbonChart = () => {
  return (
    <div className="w-full h-[400px] glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white/90">Fiscal-Carbon Twin</h3>
          <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Real-time operational sync</p>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orion-blue neon-glow-blue" />
                <span className="text-[10px] font-bold text-white/40 tracking-wider">SPENDING</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-mint-green neon-glow-green" />
                <span className="text-[10px] font-bold text-white/40 tracking-wider">CARBON</span>
            </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34D399" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#34D399" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#ffffff30', fontSize: 10, fontWeight: 600 }}
            dy={10}
          />
          <YAxis 
            yAxisId="left"
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#3B82F6', fontSize: 10, fontWeight: 600 }}
            dx={-10}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#34D399', fontSize: 10, fontWeight: 600 }}
            dx={10}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#ffffff10', strokeWidth: 2 }} />
          <Area 
            yAxisId="left"
            type="monotone" 
            dataKey="spend" 
            stroke="#3B82F6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSpend)" 
            animationDuration={2000}
          />
          <Area 
            yAxisId="right"
            type="monotone" 
            dataKey="carbon" 
            stroke="#34D399" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorCarbon)" 
            animationDuration={2500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FiscalCarbonChart;
