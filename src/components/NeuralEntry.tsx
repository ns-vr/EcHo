import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, Mail, ArrowRight, ShieldCheck, Sparkles, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';
import { UserRole } from '../types';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export const NeuralEntry = ({ onLogin }: { onLogin: (role: UserRole) => void }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('Sustainability Lead');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check for existing profile
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const data = userDoc.data();
        onLogin(data.role as UserRole);
      } else {
        // Go to role selection if new user
        setStep(2);
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setError("Neural link establishment failed. Vector rejected.");
    } finally {
      setLoading(false);
    }
  };

  const handleInitializeProfile = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    setError(null);
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      const profileData = {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        role: role,
        updatedAt: serverTimestamp(),
        dna: {
            riskTolerance: 50,
            costPriority: 50,
            actionSpeed: 50
        }
      };
      
      await setDoc(userDocRef, profileData);
      onLogin(role);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.WRITE, `users/${auth.currentUser?.uid}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orion-blue/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-mint-green/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10 glass-card p-10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 mb-6 mx-auto relative flex items-center justify-center"
          >
             <div className="absolute inset-0 border-2 border-orion-blue/20 rounded-full" />
             <div className="absolute inset-0 border-2 border-mint-green/40 border-t-transparent rounded-full" />
             <Fingerprint className="w-8 h-8 text-white relative z-10" />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tighter mb-2">NEURAL ENTRY</h1>
          <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em]">Secure Sustainability Terminal</p>
        </div>

        {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-xs font-mono">
                {error}
            </div>
        )}

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <p className="text-center text-white/60 text-sm mb-6">
                    Sign in with your corporate Google identity to access the mission control grid.
                </p>
                <button
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full py-4 bg-white text-black rounded-xl flex items-center justify-center gap-3 font-bold hover:bg-white/90 transition-all group overflow-hidden relative"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                        <>
                            <LogIn className="w-5 h-5" />
                            AUTHORIZE VIA GOOGLE
                        </>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest pl-1">Assign Clearance (Role)</label>
                  <div className="grid grid-cols-1 gap-2">
                    {(['Founder', 'Engineer', 'Sustainability Lead'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={cn(
                          "w-full py-4 px-6 rounded-xl text-left border transition-all flex items-center justify-between group",
                          role === r ? "border-orion-blue bg-orion-blue/10 text-white" : "border-white/5 bg-white/5 text-white/40 hover:border-white/20"
                        )}
                      >
                        <span className="text-sm font-bold tracking-tight">{r}</span>
                        {role === r && <ShieldCheck className="w-4 h-4 text-orion-blue" />}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                    onClick={handleInitializeProfile}
                    disabled={loading}
                    className="w-full py-4 mt-4 bg-white text-black rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-white/90 transition-all group relative overflow-hidden"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                        <>
                            INITIATE COMMAND
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center gap-4">
             <div className="flex items-center gap-4 text-white/20">
                <div className="w-1 h-1 bg-current rounded-full" />
                <div className="w-1 h-1 bg-current rounded-full" />
                <div className="w-1 h-1 bg-current rounded-full" />
             </div>
             <p className="text-[10px] text-white/30 font-mono text-center leading-relaxed">
                <Sparkles className="w-3 h-3 inline-block mr-1 text-mint-green" />
                BY PROCEEDING, YOU AGREE TO AUTONOMOUS SUSTAINABILITY PROTOCOLS v2.9
             </p>
        </div>
      </motion.div>
    </div>
  );
};
