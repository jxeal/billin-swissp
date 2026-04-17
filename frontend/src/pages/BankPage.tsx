import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Landmark, ArrowRightLeft } from 'lucide-react';

export const BankPage: React.FC = () => (
  <DashboardLayout>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Cash and Bank</h1>
        <p className="text-gray-500 text-sm">Manage fluid assets across multiple bank accounts and cash registers.</p>
      </div>
      <button className="flex items-center gap-2 border border-brand-primary text-brand-primary px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-brand-primary/5 transition-all">
        <ArrowRightLeft size={18} />
        New Transfer
      </button>
    </div>
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col items-center justify-center p-12 text-center text-gray-300">
       <Landmark size={48} className="mb-4" />
       Accounting ledgers are being initialized.
    </div>
  </DashboardLayout>
);
