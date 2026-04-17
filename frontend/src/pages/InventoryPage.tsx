import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Package, Plus, Search, Filter } from 'lucide-react';

export const InventoryPage: React.FC = () => (
  <DashboardLayout>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Inventory / Stock</h1>
        <p className="text-gray-500 text-sm">Manage your product catalog, monitor stock levels and track warehouse movements.</p>
      </div>
      <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-brand-primary/20 hover:opacity-90 active:scale-95 transition-all">
        <Plus size={18} />
        Add New Item
      </button>
    </div>

    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col items-center justify-center p-12 text-center">
       <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6 border border-gray-100">
         <Package size={40} />
       </div>
       <h2 className="text-xl font-bold text-gray-900 mb-2">Inventory Ledger</h2>
       <p className="text-gray-400 text-sm max-w-sm mb-8">You haven't added any products to your inventory yet. Start building your catalog to enable sales tracking.</p>
       <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-gray-400 border border-gray-100">
             <Search size={16} />
             <span className="text-xs font-bold uppercase tracking-widest">Search Stock</span>
          </div>
          <div className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors">
             <Filter size={16} />
             <span className="text-xs font-bold uppercase tracking-widest">Filters</span>
          </div>
       </div>
    </div>
  </DashboardLayout>
);
