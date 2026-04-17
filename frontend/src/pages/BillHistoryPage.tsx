import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { History, Download, Calendar } from 'lucide-react';

export const BillHistoryPage: React.FC = () => (
  <DashboardLayout>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Bill History</h1>
        <p className="text-gray-500 text-sm">Review all past invoices, receipts, and transactional records for your business.</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 px-5 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-gray-50 transition-all">
          <Download size={18} />
          Export
        </button>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-brand-primary/20 transition-all">
          <Calendar size={18} />
          Filter Date
        </button>
      </div>
    </div>
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col items-center justify-center p-12 text-center opacity-60 italic text-gray-400">
       <History size={48} className="mb-4" />
       Historical transaction data will appear here.
    </div>
  </DashboardLayout>
);
