import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { BarChart3, PieChart, LineChart, Download, Calendar, Filter, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';

const reports = [
  { 
    id: 'pnl', 
    title: 'Profit & Loss', 
    icon: <BarChart3 size={20} />,
    color: '#157911',
    description: 'Detailed analysis of your income and expenses over the selected period.',
    stats: [
      { label: 'Total Revenue', value: '$124,500', trend: '+12%', isUp: true },
      { label: 'Total Expenses', value: '$84,200', trend: '+5%', isUp: false },
      { label: 'Net Profit', value: '$40,300', trend: '+18%', isUp: true },
    ],
    chartData: [
      { name: 'Jan', revenue: 4000, expenses: 2400 },
      { name: 'Feb', revenue: 3000, expenses: 1398 },
      { name: 'Mar', revenue: 2000, expenses: 9800 },
      { name: 'Apr', revenue: 2780, expenses: 3908 },
      { name: 'May', revenue: 1890, expenses: 4800 },
      { name: 'Jun', revenue: 2390, expenses: 3800 },
      { name: 'Jul', revenue: 3490, expenses: 4300 },
    ]
  },
  { 
    id: 'balance', 
    title: 'Balance Sheet', 
    icon: <PieChart size={20} />,
    color: '#1e88e5',
    description: 'A snapshot of your financial position including assets, liabilities, and equity.',
    stats: [
      { label: 'Total Assets', value: '$540,000', trend: '+8%', isUp: true },
      { label: 'Total Liabilities', value: '$210,000', trend: '-2%', isUp: true },
      { label: 'Cash Reserve', value: '$120,000', trend: '+15%', isUp: true },
    ],
    chartData: [
      { name: 'Assets', value: 540000 },
      { name: 'Liabilities', value: 210000 },
      { name: 'Equity', value: 330000 },
    ]
  },
  { 
    id: 'sales', 
    title: 'Sales Analytics', 
    icon: <LineChart size={20} />,
    color: '#ff4e00',
    description: 'Visualize your sales performance and customer acquisition metrics.',
    stats: [
      { label: 'Closed Deals', value: '1,240', trend: '+22%', isUp: true },
      { label: 'Conversion Rate', value: '4.8%', trend: '+0.5%', isUp: true },
      { label: 'Avg Sale Value', value: '$240', trend: '-1%', isUp: false },
    ],
    chartData: [
      { name: 'Mon', sales: 400 },
      { name: 'Tue', sales: 300 },
      { name: 'Wed', sales: 200 },
      { name: 'Thu', sales: 278 },
      { name: 'Fri', sales: 189 },
      { name: 'Sat', sales: 239 },
      { name: 'Sun', sales: 349 },
    ]
  },
];

export const ReportsPage: React.FC = () => {
  const [activeReportId, setActiveReportId] = useState('pnl');
  const activeReport = reports.find(r => r.id === activeReportId) || reports[0];

  return (
    <DashboardLayout>
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2 text-brand-primary uppercase tracking-tight">Reports & Analytics</h1>
          <p className="text-gray-500 text-sm">Deep dive into your business performance with automated reporting tools.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex items-center gap-2 bg-white border border-gray-100 px-4 py-2.5 rounded-xl shadow-sm text-gray-500 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 transition-colors">
              <Calendar size={16} />
              Last 30 Days
           </div>
           <div className="flex items-center gap-2 bg-white border border-gray-100 px-4 py-2.5 rounded-xl shadow-sm text-gray-500 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 transition-colors">
              <Download size={16} />
              Export PDF
           </div>
           <button className="bg-brand-primary text-white p-2.5 rounded-xl shadow-lg shadow-brand-primary/20 hover:opacity-90 active:scale-95 transition-all">
              <Filter size={18} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 pl-2">Report Types</h3>
          {reports.map((report) => (
            <button
              key={report.id}
              onClick={() => setActiveReportId(report.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left border ${
                activeReportId === report.id 
                  ? 'bg-white border-brand-primary/20 shadow-xl shadow-brand-primary/5 translate-x-2' 
                  : 'bg-gray-50/50 border-transparent hover:bg-white hover:border-gray-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                activeReportId === report.id ? 'bg-brand-primary text-white' : 'bg-white text-gray-400 border border-gray-100'
              }`}>
                {report.icon}
              </div>
              <div>
                <h4 className={`text-sm font-bold uppercase tracking-tight ${activeReportId === report.id ? 'text-brand-primary' : 'text-gray-500'}`}>
                  {report.title}
                </h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">
                  View Data
                </p>
              </div>
            </button>
          ))}
          
          <div className="p-6 bg-[#F0F7FF] rounded-2xl border border-[#D1E9FF] mt-10">
             <h4 className="text-[10px] font-bold text-[#1E88E5] uppercase tracking-widest mb-2">Pro Feature</h4>
             <p className="text-xs text-[#1E88E5]/80 leading-relaxed mb-4">Unlock advanced AI-powered forecasting and predictive revenue reporting.</p>
             <button className="w-full bg-[#1E88E5] text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#1565C0] transition-colors">Upgrade Plan</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReportId}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/20 p-8 lg:p-12 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
                 <div className="max-w-xl">
                    <h2 className="text-4xl font-bold text-gray-900 font-brand tracking-tight mb-3">
                      {activeReport.title} Report
                    </h2>
                    <p className="text-gray-500 leading-relaxed text-sm">
                      {activeReport.description} This data is synced from your primary ledgers and bank accounts in real-time.
                    </p>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-3 md:flex md:flex-col gap-4 shrink-0">
                    {activeReport.stats.map((stat, i) => (
                      <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col justify-center min-w-[180px]">
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                         <div className="flex items-center justify-between gap-4">
                            <span className="text-lg font-bold text-gray-900 tracking-tight">{stat.value}</span>
                            <span className={`flex items-center gap-0.5 text-[10px] font-bold ${stat.isUp ? 'text-green-600' : 'text-red-600'}`}>
                               {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                               {stat.trend}
                            </span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Chart and Data Panel Split */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                 <div className="h-[400px] bg-gray-50/50 rounded-3xl p-6 border border-gray-100 shadow-inner relative overflow-hidden">
                    <div className="absolute top-4 left-6 z-10">
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Visual Trends</p>
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                      {activeReport.id === 'balance' ? (
                        <BarChart data={activeReport.chartData as any} layout="vertical" margin={{ left: 20, right: 30, top: 40, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '12px' }}
                          />
                          <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40}>
                            {activeReport.chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 0 ? '#157911' : index === 1 ? '#ff4e00' : '#1e88e5'} />
                            ))}
                          </Bar>
                        </BarChart>
                      ) : (
                        <AreaChart data={activeReport.chartData as any} margin={{ top: 50, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#157911" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#157911" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ff4e00" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#ff4e00" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '12px' }}
                          />
                          {activeReport.id === 'pnl' ? (
                            <>
                              <Area type="monotone" dataKey="revenue" stroke="#157911" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                              <Area type="monotone" dataKey="expenses" stroke="#ff4e00" strokeWidth={3} fillOpacity={0} />
                            </>
                          ) : (
                            <Area type="monotone" dataKey="sales" stroke="#ff4e00" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                          )}
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                 </div>

                 <div className="space-y-6">
                    <div className="flex justify-between items-center px-2">
                       <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Summary breakdown</h3>
                       <button className="text-[10px] font-bold text-brand-primary uppercase tracking-widest underline underline-offset-4">Download CSV</button>
                    </div>
                    <div className="space-y-3">
                       {activeReport.chartData.map((item, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-gray-300 transition-all group">
                            <div className="flex items-center gap-4">
                               <div className="w-2 h-8 rounded-full bg-brand-primary group-hover:bg-brand-primary/50 transition-colors"></div>
                               <div>
                                  <p className="text-xs font-bold text-gray-400 uppercase leading-none mb-1">{item.name}</p>
                                  <p className="text-sm font-bold text-gray-900">Monthly Snapshot</p>
                               </div>
                            </div>
                            <div className="text-right">
                               <p className="text-sm font-bold text-gray-900">
                                 {activeReport.id === 'balance' ? `$${(item.value as number).toLocaleString()}` : 
                                  activeReport.id === 'sales' ? item.sales : `$${item.revenue}`}
                               </p>
                               <p className="text-[9px] font-bold text-green-600 uppercase tracking-widest leading-none mt-1">Status: Audited</p>
                            </div>
                         </div>
                       ))}
                    </div>
                    <div className="pt-4 px-2">
                       <div className="flex items-center gap-3 text-xs text-gray-400 font-medium italic">
                          <span>* This report is generated automatically based on your real-time ledger activity.</span>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};
