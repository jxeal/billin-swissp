import React from 'react';
import { SetupLayout } from '../components/SetupLayout';
import { Input, Button, Select, TextArea } from '../components/FormElements';
import { Upload, Phone as PhoneIcon, Mail, Fingerprint } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SetupBasicDetail: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Setup Basic Details function called");
    
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "save_basic_details" })
        });
      }
      navigate('/setup/business');
    } catch (error) {
      console.error("Save basic details failed", error);
    }
  };

  return (
    <SetupLayout>
      <div className="mb-12">
        <div className="flex items-center gap-2 text-brand-primary mb-2">
           <div className="w-1 h-6 bg-brand-primary rounded-full"></div>
           <h2 className="text-xl font-bold uppercase tracking-widest font-brand">Basic Detail</h2>
        </div>
        <p className="text-gray-500 text-sm">Let's start with your identity and core business information.</p>
      </div>

      <form className="space-y-10" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Basic Information</h3>
              <Input label="Business Name" placeholder="e.g. Nexus Tech Solutions" />
              <Input label="Owner Detail" placeholder="Full Legal Name" />
              <Select 
                label="Business Category" 
                options={[
                  { value: 'retail', label: 'Retail & E-commerce' },
                  { value: 'tech', label: 'Technology / SaaS' },
                  { value: 'service', label: 'Service Provider' },
                  { value: 'other', label: 'Other' },
                ]} 
              />
            </div>

            <div className="space-y-6 pt-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Location & Contact</h3>
              <TextArea label="Business Address" placeholder="Street, City, Zip Code" />
              <div className="grid grid-cols-2 gap-4">
                 <Input label="Pincode" placeholder="XXXXXX" />
                 <Input label="Email ID" placeholder="hello@company.com" icon={<Mail size={16} />} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <Input label="Phone Number 1" placeholder="9988776655" icon={<PhoneIcon size={16} />} />
                 <Input label="Phone Number 2" placeholder="Optional" icon={<PhoneIcon size={16} />} />
              </div>
              <Input label="Owner Number" placeholder="Primary mobile" icon={<PhoneIcon size={16} />} />
              <TextArea label="Business Description" placeholder="Describe your business in a few words..." />
            </div>
          </div>

          {/* Upload Side */}
          <div className="space-y-8">
            <div className="space-y-4">
               <label className="text-xs font-bold text-gray-700 uppercase tracking-wider text-center block">Logo Upload</label>
               <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 gap-4 hover:border-brand-primary/50 transition-all cursor-pointer group">
                  <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-brand-primary group-hover:scale-110 transition-all">
                    <Upload size={32} />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">Choose Brand File</p>
                    <p className="text-[10px] text-gray-400 mt-1">PNG, SVG or JPEG (Max 5MB)</p>
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-xs font-bold text-gray-700 uppercase tracking-wider text-center block">Fingerprint / Digital Sign</label>
               <div className="aspect-video bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-6 gap-3 hover:border-brand-primary/50 transition-all cursor-pointer group">
                  <Fingerprint size={24} className="text-gray-400 group-hover:text-brand-primary" />
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Capture or Upload Signature</p>
               </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-10 border-t border-gray-100">
           <div className="w-full md:w-64">
             <Button type="submit">Save & Continue</Button>
           </div>
        </div>
      </form>
    </SetupLayout>
  );
};
