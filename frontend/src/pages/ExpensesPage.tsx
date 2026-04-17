import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Wallet, Plus } from 'lucide-react';

export const ExpensesPage: React.FC = () => (
  <DashboardLayout>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Business Expenses</h1>
        <p className="text-gray-500 text-sm">Monitor operational costs, utilities, and daily petty cash expenditures.</p>
      </div>
      <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-brand-primary/20 transition-all">
        <Plus size={18} />
        Add Expense
      </button>
    </div>
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col items-center justify-center p-12 text-center text-gray-300">
       <Wallet size={48} className="mb-4" />
       No expenses recorded this period.
    </div>
  </DashboardLayout>
);
