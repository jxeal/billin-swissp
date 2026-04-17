import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Calculator, ShoppingBag, Zap, Monitor } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const POSPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2 text-brand-primary uppercase tracking-tight">POS Control Center</h1>
          <p className="text-gray-500 text-sm">Launch standalone retail terminals or perform quick sales directly from the dashboard.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Terminal Card */}
        <div 
          onClick={() => navigate('/pos/terminal')}
          className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-primary/5 transition-all group"
        >
          <div className="w-20 h-20 bg-gray-50 text-brand-primary rounded-2xl flex items-center justify-center mb-6 border border-gray-100 group-hover:bg-brand-primary group-hover:text-white transition-all shadow-sm">
             <Monitor size={36} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2 font-brand uppercase tracking-tight">Main Terminal</h3>
          <p className="text-gray-500 text-sm mb-8 max-w-xs">Full-screen checkout experience with category browsing and detailed order summary.</p>
          <div className="flex items-center gap-2 bg-brand-primary text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-brand-primary/20 group-hover:scale-105 transition-all">
             Initialize Terminal
          </div>
        </div>

        {/* Quick Sell Card */}
        <div 
          onClick={() => navigate('/pos/quicksell')}
          className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-[#ff4e00]/30 hover:shadow-xl hover:shadow-[#ff4e00]/5 transition-all group"
        >
          <div className="w-20 h-20 bg-gray-50 text-[#ff4e00] rounded-2xl flex items-center justify-center mb-6 border border-gray-100 group-hover:bg-[#ff4e00] group-hover:text-white transition-all shadow-sm">
             <Zap size={36} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2 font-brand uppercase tracking-tight">Quick Sell</h3>
          <p className="text-gray-500 text-sm mb-8 max-w-xs">High-speed entry mode with touch-optimized keypad for rapid manual billing.</p>
          <div className="flex items-center gap-2 bg-[#ff4e00] text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#ff4e00]/20 group-hover:scale-105 transition-all">
             Start Quick Session
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
