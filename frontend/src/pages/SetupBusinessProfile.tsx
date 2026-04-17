import React, { useState } from 'react';
import { SetupLayout } from '../components/SetupLayout';
import { Input, Button, TextArea, Select, Toggle } from '../components/FormElements';
import { Mail, Globe, Shield, PenTool, Hash, Landmark, CreditCard, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SetupBusinessProfile: React.FC = () => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState({ biometric: true, digital: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Setup Business Details function called");
    
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "save_business_details", auth })
        });
      }
      navigate('/setup/trading');
    } catch (error) {
      console.error("Save business details failed", error);
    }
  };

  return (
    <SetupLayout>
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 font-brand mb-2">Business Profile Details</h1>
        <p className="text-gray-500 text-sm max-w-2xl">Ensure your core business identity is accurate to enable seamless invoicing, regulatory compliance, and payment processing.</p>
      </div>

      <form className="space-y-10" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
          {/* Main Form Area */}
          <div className="xl:col-span-3 space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <TextArea 
                label="Legal Business Name" 
                placeholder="e.g. Nexus Premium Electronics Ltd." 
                className="min-h-[80px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Primary Owner" placeholder="Full legal name" />
              <Input label="GST / Tax Identification" placeholder="22AAAAA0000A1Z5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Corporate Email" placeholder="billing@company.com" icon={<Mail size={16} />} />
              <Input label="Official Website" placeholder="www.nexus.com" icon={<Globe size={16} />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
              <div className="lg:col-span-2">
                <TextArea label="Registered Office Address" placeholder="Suite 500, Technology Square..." className="min-h-[100px]" />
              </div>
              <div className="space-y-6">
                <Select label="State of operation" options={[{ value: 'delhi', label: 'Delhi' }, { value: 'mh', label: 'Maharashtra' }]} />
                <div className="flex flex-col gap-1">
                   <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">State Code</label>
                   <div className="bg-gray-100 p-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-500">
                      07 (Auto)
                   </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
               <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">PAN NO.</label>
               <input 
                 placeholder="ABCDE1234F"
                 maxLength={10}
                 className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm font-mono tracking-widest focus:ring-2 focus:ring-brand-primary/20 outline-none uppercase"
               />
            </div>
          </div>

          {/* Right Sidebar Widgets */}
          <div className="space-y-8 xl:col-span-1">
            {/* Authorization Card */}
            <div className="bg-[#F0F7FF] p-6 rounded-2xl border border-[#D1E9FF] space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-[10px] font-bold text-[#1E88E5] uppercase tracking-widest">Authorization</h3>
                  <div className="bg-white/50 px-2 py-1 rounded text-[10px] font-bold text-[#1E88E5] border border-[#BBDEFB]">
                    0/2 Enabled
                  </div>
               </div>
               <div className="space-y-3">
                 <Toggle 
                   label="Biometric Login" 
                   active={auth.biometric} 
                   onChange={() => setAuth(prev => ({...prev, biometric: !prev.biometric}))} 
                   icon={<Shield size={16} />}
                 />
                 <Toggle 
                   label="Digital Signature" 
                   active={auth.digital} 
                   onChange={() => setAuth(prev => ({...prev, digital: !prev.digital}))} 
                   icon={<PenTool size={16} />}
                 />
               </div>
            </div>

            {/* Banking Details Card */}
            <div className="bg-[#E0F7F9] p-6 rounded-2xl border border-[#B2EBF2] space-y-6">
               <div className="flex items-center gap-2">
                 <Landmark size={18} className="text-[#00ACC1]" />
                 <h3 className="text-[10px] font-bold text-[#00ACC1] uppercase tracking-widest">Insert Banking Details</h3>
               </div>
               <div className="space-y-4">
                 <div className="space-y-1">
                   <label className="text-[9px] font-bold text-[#00ACC1] uppercase">Financial Institution</label>
                   <input className="w-full bg-white/70 border border-[#B2EBF2] rounded-lg p-2.5 text-xs outline-none focus:bg-white" placeholder="Global Reserve Bank" />
                 </div>
                 <div className="space-y-1">
                   <label className="text-[9px] font-bold text-[#00ACC1] uppercase">Settlement Account</label>
                   <input className="w-full bg-white/70 border border-[#B2EBF2] rounded-lg p-2.5 text-xs outline-none focus:bg-white" placeholder="XXXX XXXX 9081" />
                 </div>
                 <div className="space-y-1">
                   <label className="text-[9px] font-bold text-[#00ACC1] uppercase">SWIFT / IFSC Code</label>
                   <input className="w-full bg-white/70 border border-[#B2EBF2] rounded-lg p-2.5 text-xs outline-none focus:bg-white" placeholder="GRB000045" />
                 </div>
                 
                 <button className="w-full bg-[#E0F7F9] border border-[#00ACC1] text-[#00ACC1] py-2.5 rounded-lg flex items-center justify-center gap-2 text-[10px] font-bold hover:bg-[#B2EBF2] transition-colors uppercase tracking-widest">
                   <QrCode size={14} />
                   Merchant QR Code
                 </button>

                 <div className="flex items-center justify-between pt-2">
                    <span className="text-[9px] font-bold text-[#00ACC1] uppercase">Add QR</span>
                    <select className="bg-white/70 border border-[#B2EBF2] rounded px-2 py-1 text-[10px] outline-none">
                       <option>G-Pay</option>
                       <option>PhonePe</option>
                    </select>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-10 border-t border-gray-100">
           <Button type="button" variant="secondary" onClick={() => navigate('/setup/basic')} className="w-full md:w-[200px]">Back</Button>
           <Button type="submit" className="w-full md:w-[250px]">Complete Business Setup</Button>
        </div>
      </form>
    </SetupLayout>
  );
};
