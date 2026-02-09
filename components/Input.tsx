
import React from 'react';

interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  type?: 'text' | 'textarea';
}

const Input: React.FC<InputProps> = ({ label, placeholder, value, onChange, type = 'text' }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-bold text-orange-400">{label}</label>
      {type === 'text' ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-gray-600 focus:outline-none glow-orange-focus transition-all duration-300"
        />
      ) : (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-gray-600 focus:outline-none glow-orange-focus transition-all duration-300 resize-none"
        />
      )}
    </div>
  );
};

export default Input;
