import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { ShoppingCart, ArrowLeftRight } from 'lucide-react';

export const SalesPurchasePage: React.FC = () => (
  <DashboardLayout>
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Sales & Purchase</h1>
      <p className="text-gray-500 text-sm">Track your organizational transactions and supply chain acquisitions.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
             <ShoppingCart size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Sales Ledger</h3>
          <p className="text-gray-500 text-sm mb-6">Record and manage outbound sales to your customers.</p>
          <button className="text-blue-600 font-bold text-xs uppercase tracking-widest border border-blue-200 px-6 py-2 rounded-lg hover:bg-blue-50 transition-all">New Sale</button>
       </div>
       <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-2xl flex items-center justify-center mb-6">
             <ArrowLeftRight size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Purchase Ledger</h3>
          <p className="text-gray-500 text-sm mb-6">Log incoming stock and expenditures from your suppliers.</p>
          <button className="text-brand-primary font-bold text-xs uppercase tracking-widest border border-brand-primary/20 px-6 py-2 rounded-lg hover:bg-brand-primary/5 transition-all">New Purchase</button>
       </div>
    </div>
  </DashboardLayout>
);
