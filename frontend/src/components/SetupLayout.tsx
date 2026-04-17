import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Circle, Menu, X } from 'lucide-react';

interface SetupLayoutProps {
  children: React.ReactNode;
}

const steps = [
  { id: 'basic', label: 'Basic detail', path: '/setup/basic' },
  { id: 'business', label: 'Business Detail', path: '/setup/business' },
  { id: 'trading', label: 'Daily Trading Setup', path: '/setup/trading' },
];

export const SetupLayout: React.FC<SetupLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currentStepIndex = steps.findIndex(s => location.pathname.startsWith(s.path));

  const SidebarContent = () => (
    <>
      <div className="mb-16">
        <p className="text-brand-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Onboarding</p>
        <h2 className="text-2xl font-bold text-gray-900 font-brand">SETUP PROCESS</h2>
      </div>

      <nav className="space-y-8 flex-1">
        {steps.map((step, index) => {
          const isActive = location.pathname.startsWith(step.path);
          const isCompleted = index < currentStepIndex;

          return (
            <div 
              key={step.id} 
              className={`flex items-center gap-4 transition-all duration-300 ${isActive ? 'translate-x-2' : ''}`}
            >
              <div className={`relative flex items-center justify-center`}>
                {index < steps.length - 1 && (
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-8 bg-gray-300 ${isCompleted ? 'bg-brand-primary' : ''}`} />
                )}
                {isCompleted ? (
                  <div className="w-6 h-6 rounded bg-brand-primary flex items-center justify-center text-white">
                     <CheckCircle2 size={14} />
                  </div>
                ) : isActive ? (
                  <div className="w-6 h-6 rounded bg-brand-primary flex items-center justify-center text-white font-bold text-xs ring-4 ring-brand-primary/20">
                    {index + 1}
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded bg-white border-2 border-gray-300 flex items-center justify-center text-gray-400 font-bold text-xs">
                    {index + 1}
                  </div>
                )}
              </div>
              <span className={`text-sm font-bold uppercase tracking-widest ${isActive ? 'text-brand-primary' : 'text-gray-500'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </nav>

      <div className="mt-auto pt-10">
        <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Need help?</p>
           <p className="text-xs text-brand-primary font-bold cursor-pointer hover:underline">Contact account manager</p>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between p-4 bg-[#E3F2FD] border-b border-[#BBDEFB] sticky top-0 z-50">
        <div className="font-brand font-bold text-brand-primary tracking-tight">BILLIN SWISSP</div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-brand-primary hover:bg-white/50 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-[#E3F2FD] z-50 p-10 lg:hidden flex flex-col shadow-2xl"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-80 bg-[#E3F2FD] border-r border-[#BBDEFB] flex-col p-10 sticky top-0 h-screen shrink-0 overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center overflow-x-hidden">
         <motion.div
           key={location.pathname}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.4 }}
           className="w-full max-w-[1600px] px-6 py-10 lg:px-16 lg:py-16"
         >
           {children}
         </motion.div>
      </main>
    </div>
  );
};
