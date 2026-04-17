import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { ShieldCheck, Settings, BookOpen } from 'lucide-react';

export const ManagementPage: React.FC = () => (
  <DashboardLayout>
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Management</h1>
      <p className="text-gray-500 text-sm">Control administrative settings, staff permissions, and organizational hierarchy.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <Settings className="text-brand-primary mb-4" size={24} />
          <h4 className="font-bold text-gray-900 mb-2">System Settings</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Configure global application parameters and business defaults.</p>
       </div>
       <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <ShieldCheck className="text-brand-primary mb-4" size={24} />
          <h4 className="font-bold text-gray-900 mb-2">Roles & Permissions</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Define what your staff can see and do within the Billin Swissp platform.</p>
       </div>
       <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <BookOpen className="text-brand-primary mb-4" size={24} />
          <h4 className="font-bold text-gray-900 mb-2">Activity Logs</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Audit trail of all administrative actions performed within the system.</p>
       </div>
    </div>
  </DashboardLayout>
);
