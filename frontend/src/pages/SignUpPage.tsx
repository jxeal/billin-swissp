import React, { useState } from 'react';
import { Mail, Lock, Phone, HelpCircle, Settings, ChevronDown } from 'lucide-react';
import { Input, Button } from '../components/FormElements';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

const countryCodes = [
  { code: '+1', flag: '🇺🇸' },
  { code: '+44', flag: '🇬🇧' },
  { code: '+91', flag: '🇮🇳' },
  { code: '+86', flag: '🇨🇳' },
  { code: '+81', flag: '🇯🇵' },
  { code: '+49', flag: '🇩🇪' },
  { code: '+33', flag: '🇫🇷' },
  { code: '+61', flag: '🇦🇺' },
  { code: '+971', flag: '🇦🇪' },
  { code: '+65', flag: '🇸🇬' },
  { code: '+1', flag: '🇨🇦' },
];

export const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isOtpActive, setIsOtpActive] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Signup function called");
    
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "signup", phone: phoneNumber })
        });
      }
      navigate('/setup/basic');
    } catch (error) {
      console.error("Signup failed", error);
    }
  };

  const isOtpEnabled = phoneNumber.length >= 10;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl"
      >
        <div className="mb-12 font-brand">
          <p className="text-brand-primary text-xs font-bold tracking-[0.2em] mb-1 uppercase">Billin Swissp Access Request</p>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">CREATE A BUSINESS ACCOUNT</h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input label="FULL LEGAL NAME" placeholder="Enter your full name" />
          
          <Input 
            label="EMAIL ADDRESS" 
            placeholder="Enter your email" 
            icon={<Mail className="w-4 h-4" />} 
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 w-full">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                PHONE NO
              </label>
              <div className="flex gap-2">
                <div className="relative shrink-0">
                  <select className="appearance-none bg-gray-50 border border-gray-200 rounded-xl py-3 pl-3 pr-7 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all text-sm font-semibold h-[46px] w-[82px]">
                    {countryCodes.map((c, i) => (
                      <option key={`${c.code}-${i}`} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" size={14} />
                </div>
                <div className="flex-1 relative">
                   <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                   <input 
                     placeholder="Phone number"
                     value={phoneNumber}
                     maxLength={10}
                     onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                     className="w-full h-[46px] bg-gray-50 border border-gray-200 rounded-xl p-3 pl-10 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all text-sm"
                   />
                </div>
                <button 
                  type="button"
                  disabled={!isOtpEnabled}
                  onClick={() => setIsOtpActive(true)}
                  className={`px-4 h-[46px] text-[10px] font-bold uppercase tracking-widest rounded-xl border transition-all shadow-sm active:scale-[0.98] whitespace-nowrap ${
                    isOtpEnabled 
                      ? 'bg-brand-primary text-white border-brand-primary hover:opacity-90' 
                      : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                  }`}
                >
                  Generate OTP
                </button>
              </div>
            </div>
            
            <div className={`flex flex-col gap-2 transition-all duration-300 ${isOtpActive ? 'opacity-100' : 'opacity-40 grayscale pointer-events-none'}`}>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {isOtpActive ? 'Enter Verification Code' : 'Verification Code (Locked)'}
              </label>
              <div className="flex gap-2 justify-between">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <input 
                    key={i} 
                    type="text"
                    maxLength={1}
                    disabled={!isOtpActive}
                    className="flex-1 aspect-square bg-gray-100 border border-gray-200 rounded-xl max-h-12 flex items-center justify-center text-center font-bold focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                  />
                ))}
              </div>
            </div>
          </div>

          <Input 
            label="CREATE NEW PASSWORD" 
            type="password"
            placeholder="••••••••" 
            icon={<Lock className="w-4 h-4" />} 
          />

          <Input 
            label="CONFIRM PASSWORD" 
            type="password"
            placeholder="••••••••" 
            icon={<Lock className="w-4 h-4" />} 
          />

          <div className="flex items-start gap-2 py-2">
            <input type="checkbox" className="mt-1" id="terms" />
            <label htmlFor="terms" className="text-[10px] text-gray-600 leading-tight">
              I accept the terms and conditions<br />
              Read privacy and policy and legal agreements of company
            </label>
          </div>

          <Button>SUBMIT REQUEST</Button>
          
          <div className="flex justify-center gap-6 pt-4">
            <HelpCircle className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
            <Settings className="w-6 h-6 text-gray-400 cursor-pointer hover:text-brand-primary transition-colors" />
          </div>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 italic">
            Already have an account? <Link to="/login" className="text-brand-primary not-italic font-bold hover:underline">Login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
