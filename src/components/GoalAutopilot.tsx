import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Plus, CheckCircle2, Circle, Sparkles, TrendingUp, Calendar, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { SustainabilityGoal, MicroAction, UserRole } from '../types';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, updateDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { generateMicroActions } from '../services/aiService';

export const GoalAutopilot = ({ role }: { role: UserRole }) => {
  const [goals, setGoals] = useState<SustainabilityGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', targetYear: 2030, category: 'Carbon' });
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'goals'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const g = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as SustainabilityGoal[];
      setGoals(g);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'goals');
    });
    return () => unsubscribe();
  }, []);

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.title || processing) return;

    setProcessing(true);
    try {
      const actionsData = await generateMicroActions(newGoal.title, newGoal.targetYear);
      const microActions: MicroAction[] = actionsData.map((a: any, i: number) => ({
        id: `action-${Date.now()}-${i}`,
        title: a.title,
        status: 'Pending',
        impact: a.impact,
        category: a.category
      }));

      await addDoc(collection(db, 'goals'), {
        ...newGoal,
        currentProgress: 0,
        targetValue: 100,
        unit: '%',
        actions: microActions,
        userId: auth.currentUser?.uid,
        createdAt: serverTimestamp()
      });

      setNewGoal({ title: '', targetYear: 2030, category: 'Carbon' });
      setShowForm(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'goals');
    } finally {
      setProcessing(false);
    }
  };

  const handleExecuteAction = async (goalId: string, actionId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const newActions = goal.actions.map(a => 
      a.id === actionId ? { ...a, status: 'Executed' as const } : a
    );
    
    const executedCount = newActions.filter(a => a.status === 'Executed').length;
    const newProgress = Math.round((executedCount / newActions.length) * 100);

    try {
      const docRef = doc(db, 'goals', goalId);
      await updateDoc(docRef, {
        actions: newActions,
        currentProgress: newProgress
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `goals/${goalId}`);
    }
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'goals', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `goals/${id}`);
    }
  };

  const canCreate = role === 'Founder' || role === 'Sustainability Lead';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Goal Autopilot</h2>
          <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Autonomous Strategy Matrix</p>
        </div>
        {canCreate && (
          <button 
            onClick={() => setShowForm(!showForm)}
            className="p-2 rounded-lg bg-orion-blue/20 text-orion-blue border border-orion-blue/30 hover:bg-orion-blue/30 transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreateGoal}
            className="glass-card p-6 space-y-4 overflow-hidden"
          >
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-1 pl-1">Objective</label>
                    <input 
                        value={newGoal.title}
                        onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                        placeholder="e.g. Achieve Net Zero emissions"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-orion-blue"
                    />
                </div>
                <div>
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-1 pl-1">Target Year</label>
                    <input 
                        type="number"
                        value={newGoal.targetYear}
                        onChange={e => setNewGoal({...newGoal, targetYear: parseInt(e.target.value)})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-orion-blue"
                    />
                </div>
             </div>
             <button 
                type="submit"
                disabled={processing}
                className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2"
             >
                {processing ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : <Sparkles className="w-4 h-4" />}
                INITIALIZE AI STRATEGY
             </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
             <div className="py-20 text-center opacity-20">
                <div className="w-10 h-10 border-2 border-orion-blue/30 border-t-orion-blue rounded-full animate-spin mx-auto mb-4" />
                <p className="text-xs font-mono">Syncing neural strategy...</p>
             </div>
        ) : goals.length > 0 ? (
          goals.map((goal) => (
            <motion.div 
              key={goal.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-6 group relative"
            >
               <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-orion-blue" />
                        <h3 className="text-xl font-bold tracking-tight">{goal.title}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-white/40 font-mono font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Target: {goal.targetYear}</span>
                        <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Progress: {goal.currentProgress}%</span>
                    </div>
                  </div>
                  {canCreate && (
                      <button onClick={() => handleDeleteGoal(goal.id)} className="p-2 text-white/10 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                  )}
               </div>

               {/* Progress Bar */}
               <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-8 relative">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${goal.currentProgress}%` }}
                        className="h-full bg-orion-blue neon-glow-blue transition-all duration-1000"
                    />
               </div>

               {/* Micro-Actions Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {goal.actions?.map((action) => (
                    <button
                        key={action.id}
                        disabled={action.status === 'Executed'}
                        onClick={() => handleExecuteAction(goal.id, action.id)}
                        className={cn(
                            "p-4 rounded-xl border transition-all text-left flex items-start gap-4 group/action",
                            action.status === 'Executed' 
                                ? "bg-mint-green/10 border-mint-green/30 opacity-60 pointer-events-none" 
                                : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10"
                        )}
                    >
                        <div className="mt-1">
                            {action.status === 'Executed' ? (
                                <CheckCircle2 className="w-5 h-5 text-mint-green" />
                            ) : (
                                <Circle className="w-5 h-5 text-white/20 group-hover/action:text-orion-blue" />
                            )}
                        </div>
                        <div className="flex-1">
                            <h4 className={cn(
                                "text-sm font-bold mb-1",
                                action.status === 'Executed' ? "text-mint-green/80" : "text-white"
                            )}>
                                {action.title}
                            </h4>
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-white/30 font-mono font-bold group-hover/action:text-orion-blue/60 transition-colors">
                                    {action.category}
                                </span>
                                <span className={cn(
                                    "text-[9px] px-2 py-0.5 rounded-full border border-white/10",
                                    action.status === 'Executed' ? "border-mint-green/20 text-mint-green" : "text-white/40"
                                )}>
                                    {action.impact} Impact
                                </span>
                            </div>
                        </div>
                    </button>
                  ))}
               </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center glass-card border-dashed">
             <Target className="w-12 h-12 text-white/5 mx-auto mb-4" />
             <p className="text-sm font-bold text-white/30 uppercase tracking-widest">No Active Strategic Goals</p>
             <p className="text-[10px] text-white/20 mt-1">Initiate a neutral entry override to begin</p>
          </div>
        )}
      </div>
    </div>
  );
};
