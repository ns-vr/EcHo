import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Leaf, 
  Zap, 
  TrendingDown, 
  ShieldCheck, 
  Cpu, 
  BarChart3,
  Waves,
  Sparkles,
  LogOut,
  User as UserIcon,
  Activity,
  Calendar,
  Share2,
  Settings,
  Menu,
  Target
} from 'lucide-react';
import { cn } from './lib/utils';
import { UserRole } from './types';

// Components
import { NeuralEntry } from './components/NeuralEntry';
import { EchoBot } from './components/EchoBot';
import { CommandBar } from './components/CommandBar';
import { FiscalCarbonChart } from './components/FiscalCarbonChart';
import { Simulator } from './components/Simulator';
import { AnomaliesFeed } from './components/AnomaliesFeed';
import { LiveGeoIntelligence } from './components/LiveGeoIntelligence';
import { SustainabilityDNA } from './components/SustainabilityDNA';
import { EchoAPI } from './components/EchoAPI';
import { GoalAutopilot } from './components/GoalAutopilot';
import { ErrorBoundary } from './components/ErrorBoundary';

// Firebase
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState('monitor');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const unsubProfile = onSnapshot(userDocRef, (doc) => {
          if (doc.exists()) {
            setUserRole(doc.data().role as UserRole);
            setIsLoggedIn(true);
          } else {
            setIsLoggedIn(false);
          }
          setAuthReady(true);
        });
        return () => unsubProfile();
      } else {
        setIsLoggedIn(false);
        setUserRole(null);
        setAuthReady(true);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-echo-dark flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-orion-blue/30 border-t-orion-blue rounded-full animate-spin" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <ErrorBoundary>
        <NeuralEntry onLogin={(role) => {
          setIsLoggedIn(true);
          setUserRole(role);
        }} />
        <EchoBot dailyTip="Did you know? Shifting computations to the Singapore region during off-peak hours can reduce carbon footprint by up to 12%." />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-echo-dark selection:bg-orion-blue/30 selection:text-white flex flex-col overflow-hidden">
        {/* Top Intelligence Bar */}
        <header className="h-16 border-b border-white/5 bg-echo-dark/80 backdrop-blur-md flex items-center justify-between px-6 z-40 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-orion-blue flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold tracking-tighter text-xl hidden sm:inline-block">ECHO</span>
            </div>
            
            <div className="h-6 w-[1px] bg-white/10 mx-2" />
            <div className="flex items-center gap-6">
                 <div className="hidden lg:flex flex-col">
                    <span className="text-[10px] text-white/30 uppercase font-mono tracking-widest leading-none">Security Level</span>
                    <span className="text-xs font-bold text-mint-green tracking-tight">{userRole?.toUpperCase()} Clearance</span>
                 </div>
                 <div className="hidden lg:flex flex-col">
                    <span className="text-[10px] text-white/30 uppercase font-mono tracking-widest leading-none">Global Impact</span>
                    <span className="text-xs font-bold text-orion-blue tracking-tight">-12.4% Carbon Drift</span>
                 </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <CommandBar />
             <div className="flex items-center gap-2 px-3 py-2 glass-card border-white/5 cursor-pointer hover:bg-white/5 transition-all">
                <UserIcon className="w-4 h-4 text-white/40" />
                <span className="text-xs font-medium hidden md:inline">{auth.currentUser?.email?.split('@')[0]}</span>
                <button onClick={handleLogout} className="p-1 hover:text-red-400">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
             </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
            {/* Sidebar Nav */}
            <aside className={cn(
            "border-r border-white/5 bg-echo-dark/50 backdrop-blur-sm transition-all duration-300 z-30 shrink-0",
            sidebarOpen ? "w-64" : "w-20"
            )}>
            <div className="p-4 flex flex-col h-full">
                <nav className="flex-1 space-y-2">
                    <NavItem icon={Activity} label="Monitor" active={activeTab === 'monitor'} onClick={() => setActiveTab('monitor')} open={sidebarOpen} />
                    <NavItem icon={Globe} label="Geo-Intel" active={activeTab === 'geo'} onClick={() => setActiveTab('geo')} open={sidebarOpen} />
                    <NavItem icon={Target} label="Goals" active={activeTab === 'goals'} onClick={() => setActiveTab('goals')} open={sidebarOpen} />
                    <NavItem icon={Share2} label="Echo API" active={activeTab === 'api'} onClick={() => setActiveTab('api')} open={sidebarOpen} />
                </nav>

                <div className="mt-auto space-y-2">
                    <NavItem icon={Settings} label="Protocols" active={false} onClick={() => {}} open={sidebarOpen} />
                    <button 
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="w-full flex items-center justify-center p-3 rounded-lg hover:bg-white/5 transition-colors"
                    >
                    <Menu className="w-5 h-5 text-white/40" />
                    </button>
                </div>
            </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_100%)] p-6">
                <AnimatePresence mode="wait">
                    {activeTab === 'monitor' && (
                        <motion.div 
                            key="monitor"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 max-w-screen-2xl mx-auto"
                        >
                             {/* Top Intelligence Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {[
                                { label: 'Carbon Index', value: '4,281 kg', delta: '-12%', icon: Leaf, color: 'text-mint-green' },
                                { label: 'Energy Load', value: '89.4 MWh', delta: '+2%', icon: Zap, color: 'text-amber-400' },
                                { label: 'System ROI', value: '$2.1M', delta: '+18.4%', icon: BarChart3, color: 'text-orion-blue' },
                                { label: 'Neural Health', value: 'STABLE', delta: 'v4.2', icon: Cpu, color: 'text-purple-400' },
                                ].map((stat, i) => (
                                <StatCard key={stat.label} {...stat} i={i} />
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                <div className="lg:col-span-8 space-y-6">
                                    <FiscalCarbonChart />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="h-[430px]">
                                            <AnomaliesFeed />
                                        </div>
                                        <Simulator role={userRole || 'Sustainability Lead'} />
                                    </div>
                                </div>
                                <div className="lg:col-span-4 space-y-6">
                                    <SustainabilityDNA />
                                    <EchoAPI />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'geo' && (
                        <motion.div 
                            key="geo"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="h-full"
                        >
                            <LiveGeoIntelligence />
                        </motion.div>
                    )}

                    {activeTab === 'goals' && (
                        <motion.div 
                            key="goals"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <GoalAutopilot role={userRole || 'Sustainability Lead'} />
                        </motion.div>
                    )}

                    {activeTab === 'api' && (
                        <motion.div 
                            key="api"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <EchoAPI />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>

        {/* Global Carbon Ticker */}
        <footer className="h-8 border-t border-white/5 bg-echo-dark/90 backdrop-blur-md flex items-center px-6 overflow-hidden shrink-0">
            <div className="flex items-center gap-2 mr-8">
               <div className="w-1.5 h-1.5 rounded-full bg-mint-green animate-pulse" />
               <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest whitespace-nowrap">Neural Link Established</span>
            </div>
            <div className="flex-1 flex items-center gap-12 text-[9px] font-mono whitespace-nowrap overflow-hidden">
                <div className="animate-marquee inline-flex gap-12">
                   <span className="text-white/30">CARBON PRICE: <span className="text-white">$84.22/t (+1.2%)</span></span>
                   <span className="text-white/30">RENEWABLE MIX: <span className="text-mint-green">89.4% GLOBAL</span></span>
                   <span className="text-white/30">NET ZERO COUNTDOWN: <span className="text-orion-blue italic">2049:12:04:12:05</span></span>
                   <span className="text-white/30">GRID DRIFT: <span className="text-white">-0.002Hz</span></span>
                   <span className="text-white/30">SYSTEM TEMPERATURE: <span className="text-white">21.4°C</span></span>
                </div>
            </div>
        </footer>

        <EchoBot dailyTip={`Priority for your role [${userRole}]: Optimize regional workload balance.`} />
      </div>
    </ErrorBoundary>
  );
}

const NavItem = ({ icon: Icon, label, active, onClick, open }: any) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 p-3 rounded-lg transition-all group relative",
      active ? "bg-orion-blue/10 text-white" : "text-white/40 hover:text-white hover:bg-white/5"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-orion-blue" : "group-hover:text-white")} />
    {open && <span className="text-sm font-medium">{label}</span>}
    {active && (
      <motion.div 
        layoutId="activeNav"
        className="absolute left-0 w-1 h-3/5 bg-orion-blue rounded-r-full"
      />
    )}
  </button>
);

const StatCard = ({ icon: Icon, label, value, delta, color, i }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.1 }}
    className="glass-card p-4 flex flex-col gap-3 group hover:border-white/20 transition-all cursor-crosshair"
  >
    <div className="flex items-center justify-between">
      <Icon className={cn("w-4 h-4", color)} />
      <span className={cn("text-[10px] font-bold uppercase tracking-widest", delta.startsWith('+') ? 'text-red-400' : 'text-mint-green')}>
        {delta}
      </span>
    </div>
    <div>
      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">{label}</p>
      <h4 className="text-xl font-bold tracking-tighter group-hover:neon-glow-blue transition-all">{value}</h4>
    </div>
  </motion.div>
);
