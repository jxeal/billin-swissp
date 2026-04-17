import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Users, UserPlus } from 'lucide-react';

export const PartiesPage: React.FC = () => (
  <DashboardLayout>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Parties</h1>
        <p className="text-gray-500 text-sm">Manage contacts for customers, suppliers, and internal stakeholders.</p>
      </div>
      <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-brand-primary/20 transition-all">
        <UserPlus size={18} />
        Add Party
      </button>
    </div>
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col items-center justify-center p-12 text-center text-gray-400">
       <Users size={48} className="mb-4 text-gray-200" />
       Contact directory is empty.
    </div>
  </DashboardLayout>
);
