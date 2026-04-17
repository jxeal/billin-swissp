import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  History, 
  ShoppingCart, 
  Users, 
  ShieldCheck, 
  Calculator, 
  Wallet, 
  Landmark, 
  BarChart3,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  User
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'inventory', label: 'Inventory / Stock', icon: Package, path: '/inventory' },
  { id: 'history', label: 'Bill History', icon: History, path: '/history' },
  { id: 'sales', label: 'Sales / Purchase', icon: ShoppingCart, path: '/sales' },
  { id: 'parties', label: 'Parties', icon: Users, path: '/parties' },
  { id: 'management', label: 'Management', icon: ShieldCheck, path: '/management' },
  { id: 'pos', label: 'POS', icon: Calculator, path: '/pos' },
  { id: 'expenses', label: 'Business Expenses', icon: Wallet, path: '/expenses' },
  { id: 'bank', label: 'Cash and Bank', icon: Landmark, path: '/bank' },
  { id: 'reports', label: 'Reports', icon: BarChart3, path: '/reports' },
];

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg border border-[#BBDEFB]">
            <div className="w-6 h-6 bg-brand-primary rounded-lg"></div>
          </div>
          <div className="font-brand font-bold text-brand-primary tracking-tight text-xl">
             BILLIN SWISSP
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                ${isActive 
                  ? 'bg-white text-brand-primary shadow-lg shadow-brand-primary/10 border border-[#BBDEFB] translate-x-1' 
                  : 'text-gray-500 hover:bg-white/40 hover:text-brand-primary hover:translate-x-1'}
              `}
            >
              <Icon size={20} className={isActive ? 'text-brand-primary' : 'text-gray-400 group-hover:text-brand-primary'} />
              <span className="text-sm font-bold uppercase tracking-wider">{item.label}</span>
              {isActive && <ChevronRight size={16} className="ml-auto" />}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-brand-primary/10 p-5 rounded-2xl border border-brand-primary/20">
          <p className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1">Active Plan</p>
          <p className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-tight">Business Enterprise</p>
          <div className="w-full h-1.5 bg-brand-primary/20 rounded-full overflow-hidden">
            <div className="w-[85%] h-full bg-brand-primary rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* Mobile Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[300px] bg-[#E3F2FD] z-50 lg:hidden shadow-3xl flex flex-col pt-4"
            >
               <button 
                onClick={() => setIsSidebarOpen(false)}
                className="absolute right-4 top-4 p-2 text-brand-primary hover:bg-white rounded-lg transition-colors"
               >
                 <X size={24} />
               </button>
               <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 lg:w-80 bg-[#E3F2FD] border-r border-[#BBDEFB] flex-col sticky top-0 h-screen shrink-0 overflow-hidden">
         <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 shrink-0">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsSidebarOpen(true)}
               className="lg:hidden p-2 text-brand-primary hover:bg-gray-50 rounded-lg"
             >
               <Menu size={24} />
             </button>
             <div className="hidden md:flex items-center gap-3 bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl text-gray-400 focus-within:ring-2 focus-within:ring-brand-primary/20 focus-within:bg-white transition-all w-80">
                <Search size={18} />
                <input placeholder="Search records, bills, or items..." className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder:text-gray-400 font-medium" />
             </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
             <div className="relative cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition-colors">
                <Bell size={22} className="text-gray-400" />
                <div className="absolute top-2 right-2.5 w-2 h-2 bg-[#ff4e00] rounded-full border-2 border-white"></div>
             </div>
             
             <div className="h-10 w-[1px] bg-gray-100"></div>

             <div className="flex items-center gap-3 cursor-pointer group">
                <div className="text-right hidden sm:block">
                   <p className="text-sm font-bold text-gray-900 tracking-tight leading-none mb-1">Global Reserve Bank</p>
                   <p className="text-[10px] font-bold text-brand-primary uppercase tracking-widest leading-none">Admin Access</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-brand-primary transition-all overflow-hidden shadow-inner">
                   <User size={20} />
                </div>
             </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50/30 p-6 lg:p-10 custom-scrollbar">
           <motion.div
             key={location.pathname}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
             className="w-full max-w-[1600px] mx-auto"
           >
             {children}
           </motion.div>
        </main>
      </div>
    </div>
  );
};
