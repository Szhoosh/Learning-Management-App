import type { ReactNode } from 'react';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Input({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  label,
  icon,
  fullWidth = false,
  disabled = false,
  className = '',
}: InputProps) {
  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className={`
            w-full
            ${icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5
            rounded-lg border
            bg-white
            text-gray-900
            placeholder-gray-400
            border-gray-300
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
            focus:border-transparent
            disabled:bg-gray-100
            disabled:text-gray-400
            disabled:cursor-not-allowed
            transition
            ${className}
          `}
        />
      </div>
    </div>
  );
}
