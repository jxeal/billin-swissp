import React, { useState } from 'react';
import { SetupLayout } from '../components/SetupLayout';
import { Button, Select, Toggle } from '../components/FormElements';
import { Clock, Banknote, Percent, Globe, PlaneTakeoff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SetupTradingSetup: React.FC = () => {
  const navigate = useNavigate();
  const [tradingState, setTradingState] = useState({
    holidayMode: false,
    gstInvoicing: true,
    automatedTax: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Setup Daily Trading function called");
    
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "save_trading_setup", settings: tradingState })
        });
      }
      navigate('/dashboard');
    } catch (error) {
      console.error("Save trading setup failed", error);
    }
  };

  return (
    <SetupLayout>
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Daily Trading Setup</h1>
        <p className="text-gray-500 text-sm max-w-2xl">Configure your operational parameters, tax environment, and trading preferences to power your marketplace.</p>
      </div>

      <form className="space-y-12" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                 <Globe size={18} className="text-brand-primary" />
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Regional Settings</h3>
              </div>
              <Select label="Primary Trading Currency" options={[{ value: 'usd', label: 'USD ($)' }, { value: 'eur', label: 'EUR (€)' }, { value: 'inr', label: 'INR (₹)' }]} />
              <Select label="Timezone" options={[{ value: 'utc', label: 'UTC' }, { value: 'ist', label: 'IST' }]} />
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2">
                 <Clock size={18} className="text-brand-primary" />
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Operational Hours</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <Select label="Auto-Open" options={[{ value: '08', label: '08:00 AM' }, { value: '09', label: '09:00 AM' }]} />
                 <Select label="Auto-Close" options={[{ value: '20', label: '08:00 PM' }, { value: '22', label: '10:00 PM' }]} />
              </div>
              <Toggle 
                label="Holiday Mode (Auto)" 
                active={tradingState.holidayMode} 
                onChange={() => setTradingState(prev => ({...prev, holidayMode: !prev.holidayMode}))} 
                icon={<PlaneTakeoff size={16} />} 
              />
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                 <Percent size={18} className="text-brand-primary" />
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tax & Commissions</h3>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
                 <Toggle 
                    label="Enable GST/VAT Invoicing" 
                    active={tradingState.gstInvoicing} 
                    onChange={() => setTradingState(prev => ({...prev, gstInvoicing: !prev.gstInvoicing}))} 
                    icon={<Banknote size={16} />} 
                 />
                 <Toggle 
                    label="Automated Tax Filing" 
                    active={tradingState.automatedTax} 
                    onChange={() => setTradingState(prev => ({...prev, automatedTax: !prev.automatedTax}))} 
                 />
                 <div className="pt-4 border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Platform Fee Logic</p>
                    <div className="flex items-center justify-between">
                       <span className="text-sm font-bold text-gray-700">Service Fee</span>
                       <span className="text-sm font-medium text-brand-primary">2.5% per sale</span>
                    </div>
                 </div>
              </div>
            </div>

            <div className="p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
               <h4 className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-2">Final Step</h4>
               <p className="text-xs text-brand-primary/80 leading-relaxed">By completing this setup, your business profile will be finalized and your dashboard will be activated for daily trading.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-10 border-t border-gray-100">
           <Button type="button" variant="secondary" onClick={() => navigate('/setup/business')} className="w-full md:w-[200px]">Back</Button>
           <Button type="submit" className="w-full md:w-[250px]">Launch Dashboard</Button>
        </div>
      </form>
    </SetupLayout>
  );
};
