import React, { forwardRef } from 'react';
import { Search } from 'lucide-react';

// Standard TextInput / NumberInput
export const Input = forwardRef(({
  label,
  type = 'text',
  error,
  className = '',
  id,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        id={id}
        className={`
          w-full px-3 py-2 border rounded text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all
          ${error ? 'border-red-500 focus:ring-red-400 focus:border-red-400' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-xs text-red-500 mt-1 block font-medium">{error}</span>}
    </div>
  );
});

// Select Dropdown
export const Select = forwardRef(({
  label,
  options = [],
  error,
  className = '',
  id,
  placeholder,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        className={`
          w-full px-3 py-2 border rounded text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all
          ${error ? 'border-red-500 focus:ring-red-400 focus:border-red-400' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-500 mt-1 block font-medium">{error}</span>}
    </div>
  );
});

// Textarea Input
export const Textarea = forwardRef(({
  label,
  error,
  className = '',
  id,
  rows = 3,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={`
          w-full px-3 py-2 border rounded text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all
          ${error ? 'border-red-500 focus:ring-red-400 focus:border-red-400' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-xs text-red-500 mt-1 block font-medium">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
Select.displayName = 'Select';
Textarea.displayName = 'Textarea';

export default Input;
