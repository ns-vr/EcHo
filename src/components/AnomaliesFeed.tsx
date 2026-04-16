import React, { useState, useEffect } from 'react';
import { motion, PanInfo } from 'motion/react';
import { AlertCircle, Check, X, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { Anomaly } from '../types';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, onSnapshot, query, orderBy, limit, doc, updateDoc } from 'firebase/firestore';

export const AnomaliesFeed = () => {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'anomalies';
    const q = query(
      collection(db, path),
      orderBy('timestamp', 'desc'),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Anomaly[];
      
      // Filter out non-pending if they were processed locally
      setAnomalies(docs.filter(a => (a as any).status !== 'Fixed' && (a as any).status !== 'Ignored'));
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, []);

  const handleDragEnd = async (id: string, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      const status = info.offset.x > 0 ? 'Fixed' : 'Ignored';
      
      // Optimistic UI
      setAnomalies(prev => prev.filter(a => a.id !== id));

      try {
        const docRef = doc(db, 'anomalies', id);
        await updateDoc(docRef, { status });
      } catch (err: any) {
        handleFirestoreError(err, OperationType.UPDATE, `anomalies/${id}`);
      }
    }
  };

  return (
    <div className="w-full h-full relative p-2 overflow-hidden flex flex-col">
       <div className="mb-4 flex items-center justify-between px-2">
            <div>
              <h3 className="text-sm font-bold text-white/90 uppercase tracking-tighter">Anomalies Intelligence</h3>
              <p className="text-[10px] text-white/40 font-mono tracking-widest">Neural live feed</p>
            </div>
            {!loading && (
                <div className="px-2 py-1 glass-card border-orion-blue/30 text-[10px] text-orion-blue font-bold">
                    {anomalies.length} PENDING
                </div>
            )}
       </div>

       <div className="flex-1 relative flex items-center justify-center">
            {loading ? (
                <div className="text-center py-12">
                    <div className="w-8 h-8 border-2 border-orion-blue/30 border-t-orion-blue rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-[10px] text-white/20 font-mono italic">Syncing with planetary grid...</p>
                </div>
            ) : anomalies.length > 0 ? (
                anomalies.map((anomaly, index) => (
                    <motion.div
                        key={anomaly.id}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragEnd={(_, info) => handleDragEnd(anomaly.id, info)}
                        style={{
                            zIndex: anomalies.length - index,
                            scale: 1 - index * 0.05,
                            y: index * 10
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className={cn(
                            "absolute w-full h-[320px] glass-card p-6 cursor-grab active:cursor-grabbing flex flex-col shadow-2xl overflow-hidden",
                            anomaly.severity === 'High' ? 'border-red-500/30' : 
                            anomaly.severity === 'Medium' ? 'border-amber-500/30' : 'border-blue-500/30'
                        )}
                    >
                        {/* Status Bar */}
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn(
                                "flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                anomaly.severity === 'High' ? 'bg-red-500/20 text-red-500' :
                                anomaly.severity === 'Medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'
                            )}>
                                <ShieldAlert className="w-3 h-3" />
                                {anomaly.severity} Priority
                            </div>
                            <span className="text-[10px] text-white/30 font-mono">
                                {typeof anomaly.timestamp === 'string' ? anomaly.timestamp : "LIVE"}
                            </span>
                        </div>

                        <h4 className="text-xl font-bold mb-2 tracking-tight line-clamp-1">{anomaly.location}</h4>
                        <p className="text-xs text-white/60 mb-6 leading-relaxed flex-1 overflow-hidden">
                            {anomaly.description}
                        </p>

                        <div className="mt-auto space-y-4">
                            <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-[10px] font-mono text-white/40">
                                <span className="text-mint-green">Source:</span> {anomaly.detectedBy || 'AUTO_NODE'}
                            </div>
                            
                            <div className="flex items-center justify-between gap-4 pt-2">
                                <div className="flex items-center gap-1 text-[10px] text-white/20 font-bold">
                                    <X className="w-3 h-3" /> SWIPE LEFT TO IGNORE
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-orion-blue font-bold">
                                    AUTO-FIX ON RIGHT <Check className="w-3 h-3" />
                                </div>
                            </div>
                        </div>

                        {/* Background Glow based on severity */}
                        <div className={cn(
                            "absolute -top-10 -right-10 w-32 h-32 blur-[60px] opacity-20",
                            anomaly.severity === 'High' ? 'bg-red-500' : 
                            anomaly.severity === 'Medium' ? 'bg-amber-500' : 'bg-orion-blue'
                        )} />
                    </motion.div>
                ))
            ) : (
                <div className="text-center py-12">
                    <Check className="w-12 h-12 text-mint-green mx-auto mb-4 opacity-30" />
                    <h5 className="text-sm font-bold text-white/40 uppercase tracking-widest">Operational Safety Clear</h5>
                    <p className="text-[10px] text-white/20 mt-2">All neural nodes reporting efficient</p>
                </div>
            )}
       </div>
    </div>
  );
};

export default AnomaliesFeed;
