import React from 'react';
import { Mail, HelpCircle, Settings, ArrowLeft } from 'lucide-react';
import { Input, Button } from '../components/FormElements';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo behavior: show a success state or just go back for now
    alert("Reset link sent successfully!");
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
          <p className="text-xl italic font-serif text-gray-700">Can't remember? No worries.</p>
        </div>

        <div className="mb-10 font-brand">
          <p className="text-brand-primary text-xs font-bold tracking-[0.2em] mb-1 uppercase">Recovery Access</p>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">RESET YOUR PASSWORD</h2>
        </div>

        <form className="space-y-6 text-left" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium px-1">
              Enter the email address or phone number associated with your business account. We'll send you a recovery link instantly.
            </p>
            <Input 
              label="EMAIL OR PHONE" 
              placeholder="Enter details" 
              icon={<Mail className="w-4 h-4" />}
            />
          </div>

          <div className="space-y-4 pt-4">
            <Button>SEND RESET LINK</Button>
            
            <Link 
              to="/login" 
              className="flex items-center justify-center gap-2 text-xs font-bold text-gray-400 hover:text-brand-primary transition-colors uppercase tracking-widest"
            >
              <ArrowLeft size={14} />
              Return to Login
            </Link>
          </div>
        </form>

        <div className="flex justify-center gap-6 mt-16">
          <HelpCircle className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
          <Settings className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
        </div>

        <div className="mt-12 text-center">
            <p className="text-sm text-gray-500 italic">
              Need immediate help? <a href="#" className="text-brand-primary not-italic font-bold hover:underline">Contact Support</a>
            </p>
        </div>
      </motion.div>
    </div>
  );
};
