import React from 'react';
import { Lock, HelpCircle, Settings, CheckCircle2 } from 'lucide-react';
import { Input, Button } from '../components/FormElements';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export const NewPasswordPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo behavior: simulate success and return to login
    alert("Password updated successfully!");
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center"
      >
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 font-brand">Billin Swissp</h1>
          <p className="text-xl italic font-serif text-gray-700">Security first. Set a new one.</p>
        </div>

        <div className="mb-10 font-brand">
          <p className="text-brand-primary text-xs font-bold tracking-[0.2em] mb-1 uppercase">Account Security</p>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">CREATE NEW PASSWORD</h2>
        </div>

        <form className="space-y-6 text-left" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input 
              label="NEW PASSWORD" 
              type="password"
              placeholder="••••••••" 
              icon={<Lock className="w-4 h-4" />}
            />
            <Input 
              label="CONFIRM NEW PASSWORD" 
              type="password"
              placeholder="••••••••" 
              icon={<Lock className="w-4 h-4" />}
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Password Requirements</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-gray-600">
                <CheckCircle2 size={12} className="text-green-500" />
                At least 8 characters long
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-600">
                <CheckCircle2 size={12} className="text-green-500" />
                Contain at least one uppercase letter
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button>UPDATE PASSWORD</Button>
          </div>
        </form>

        <div className="flex justify-center gap-6 mt-16">
          <HelpCircle className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
          <Settings className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
        </div>
      </motion.div>
    </div>
  );
};
