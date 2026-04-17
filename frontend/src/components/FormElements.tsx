import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, icon, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3 text-gray-500 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          {...props}
          className={`w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all ${
            icon ? 'pl-10' : ''
          }`}
        />
      </div>
    </div>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }> = ({ children, variant = 'primary', ...props }) => {
  const baseStyles = "w-full py-3.5 rounded-lg font-bold text-sm uppercase tracking-widest transition-all active:scale-[0.98]";
  const variants = {
    primary: "bg-brand-primary text-white hover:opacity-90 shadow-md",
    secondary: "bg-white border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5",
  };

  return (
    <button {...props} className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, ...props }) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</label>
    <textarea
      {...props}
      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none min-h-[100px]"
    />
  </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

import { ChevronDown } from 'lucide-react';

export const Select: React.FC<SelectProps> = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</label>
    <div className="relative">
      <select
        {...props}
        defaultValue=""
        className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl p-3 pr-10 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all text-sm font-medium"
      >
        <option value="" disabled>Select option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" size={16} />
    </div>
  </div>
);

export const Toggle: React.FC<{ label: string; active: boolean; onChange: () => void; icon?: React.ReactNode }> = ({ label, active, onChange, icon }) => (
  <button
    onClick={onChange}
    type="button"
    className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100 w-full text-left hover:bg-gray-50 transition-colors group"
  >
    <div className="flex items-center gap-3">
      {icon && <div className={`${active ? 'text-brand-primary' : 'text-gray-400'} transition-colors`}>{icon}</div>}
      <span className="text-sm font-semibold text-gray-700">{label}</span>
    </div>
    <div
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${active ? 'bg-brand-primary' : 'bg-gray-200'}`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${active ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </div>
  </button>
);
