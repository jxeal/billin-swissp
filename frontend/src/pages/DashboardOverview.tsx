import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Package, 
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  Calendar,
  Landmark,
  Wallet
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm">Welcome back. Here is what's happening with your business today.</p>
        </div>
        <div className="flex items-center gap-3 bg-white border border-gray-100 p-2 rounded-xl shadow-sm">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-primary text-white rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer">
              <Calendar size={14} />
              Today
           </div>
           <div className="px-3 py-1.5 text-gray-500 hover:text-brand-primary text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors">
              Weekly
           </div>
           <div className="px-3 py-1.5 text-gray-500 hover:text-brand-primary text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors">
              Monthly
           </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Revenue" value="$128,450.00" trend="+12.5%" isUp icon={<DollarSign size={20} />} />
        <StatCard title="Total Sales" value="1,240" trend="+8.2%" isUp icon={<TrendingUp size={20} />} />
        <StatCard title="Active Parties" value="482" trend="-2.4%" isUp={false} icon={<Users size={20} />} />
        <StatCard title="Inventory Value" value="$42,300.00" trend="+5.0%" isUp icon={<Package size={20} />} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Activity Table */}
        <div className="xl:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Recent Bill History</h3>
            <button className="text-xs font-bold text-brand-primary uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-gray-50/50">
                      <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Invoice ID</th>
                      <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Party Name</th>
                      <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Amount</th>
                      <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Status</th>
                      <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Date</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm">
                   {[
                     { id: '#INV-001', party: 'Acme Corp', amount: '$1,200.00', status: 'PAID', date: 'Oct 12, 2023' },
                     { id: '#INV-002', party: 'Global Tech', amount: '$850.50', status: 'PENDING', date: 'Oct 11, 2023' },
                     { id: '#INV-003', party: 'Future Systems', amount: '$2,400.00', status: 'PAID', date: 'Oct 10, 2023' },
                     { id: '#INV-004', party: 'Nexus Solutions', amount: '$450.00', status: 'OVERDUE', date: 'Oct 08, 2023' },
                     { id: '#INV-005', party: 'Starlight Retail', amount: '$3,100.00', status: 'PAID', date: 'Oct 07, 2023' },
                   ].map((inv) => (
                     <tr key={inv.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-4 font-bold text-gray-900">{inv.id}</td>
                        <td className="px-8 py-4 text-gray-600 font-medium">{inv.party}</td>
                        <td className="px-8 py-4 font-bold text-brand-primary">{inv.amount}</td>
                        <td className="px-8 py-4">
                           <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                             inv.status === 'PAID' ? 'bg-green-100 text-green-600' : 
                             inv.status === 'PENDING' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'
                           }`}>
                             {inv.status}
                           </span>
                        </td>
                        <td className="px-8 py-4 text-gray-400">{inv.date}</td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </div>

        {/* Quick Actions / POS Entry */}
        <div className="space-y-8">
           <div className="bg-brand-primary p-8 rounded-3xl shadow-xl shadow-brand-primary/20 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <Calculator className="text-white/20 absolute -right-4 top-8" size={100} strokeWidth={1} />
              <div className="relative z-10">
                 <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">Quick POS Entry</h3>
                 <p className="text-white/70 text-sm mb-6 leading-relaxed">Launch the POS terminal to start a new retail transaction instantly.</p>
                 <button onClick={() => navigate('/pos')} className="bg-white text-brand-primary px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg active:scale-95 transition-all">Launch Terminal</button>
              </div>
           </div>

           <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Cash & Bank Balance</h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-brand-primary shadow-sm">
                          <Landmark size={20} />
                       </div>
                       <div>
                          <p className="text-xs font-bold text-gray-400 uppercase leading-none mb-1">Main Account</p>
                          <p className="text-sm font-bold text-gray-900 tracking-tight">Global Reserve Bank</p>
                       </div>
                    </div>
                    <p className="text-sm font-bold text-gray-900">$84,320</p>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#ff4e00] shadow-sm">
                          <Wallet size={20} />
                       </div>
                       <div>
                          <p className="text-xs font-bold text-gray-400 uppercase leading-none mb-1">Cash In Hand</p>
                          <p className="text-sm font-bold text-gray-900 tracking-tight">Registers A/B</p>
                       </div>
                    </div>
                    <p className="text-sm font-bold text-gray-900">$12,450</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const StatCard: React.FC<{ title: string; value: string; trend: string; isUp: boolean; icon: React.ReactNode }> = ({ title, value, trend, isUp, icon }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-gray-50 text-brand-primary rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-brand-primary group-hover:text-white transition-all shadow-sm">
        {icon}
      </div>
      <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
        {trend}
      </div>
    </div>
    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
    <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
  </div>
);
