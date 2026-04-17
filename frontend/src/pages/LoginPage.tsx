import React from 'react';
import { EyeOff, HelpCircle, Settings } from 'lucide-react';
import { Input, Button } from '../components/FormElements';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login function called");
    
    // Setup placeholder backend call
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "login", timestamp: new Date().toISOString() })
        });
      }
      navigate('/dashboard');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2 font-brand">Billin Swissp</h1>
        <p className="text-2xl italic font-serif text-gray-700 mb-1">Welcome back. Ready to grow?</p>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-10">Enter your details below to Login</p>

        <form className="space-y-6 text-left" onSubmit={handleSubmit}>
          <Input label="Number/Email" placeholder="Enter your detail" />
          
          <div className="relative">
            <Input 
              label="Password" 
              type="password"
              placeholder="••••••••" 
            />
            <button type="button" className="absolute right-4 bottom-3 text-gray-500">
               <EyeOff className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="rounded text-brand-primary focus:ring-brand-primary border-gray-300" />
              <label htmlFor="remember" className="text-xs text-gray-500 font-medium tracking-tight">Remember me</label>
            </div>
            <Link to="/forgot-password" className="text-xs text-brand-primary font-bold hover:underline">Forgot password?</Link>
          </div>

          <div className="space-y-4 pt-4">
            <Button>Login</Button>
            
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 h-[1px] bg-gray-200"></div>
              <span className="text-[10px] font-bold text-gray-400">OR</span>
              <div className="flex-1 h-[1px] bg-gray-200"></div>
            </div>

            <button 
              type="button"
              className="w-full py-3 px-4 flex items-center justify-center gap-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-all font-semibold text-sm text-gray-700 active:scale-[0.98]"
              onClick={handleSubmit}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Login with Google
            </button>
          </div>
        </form>

        <div className="flex justify-center gap-6 mt-12">
          <HelpCircle className="w-6 h-6 text-gray-400 cursor-pointer" />
          <Settings className="w-6 h-6 text-gray-400 cursor-pointer" />
        </div>

        <div className="mt-8">
          <p className="text-sm text-gray-500 italic">
            Don't have an account? <Link to="/signup" className="text-brand-primary not-italic font-bold hover:underline">Sign Up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
