import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ label, className = '', ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-zinc-700">{label}</label>}
      <input
        ref={ref}
        className={`px-3 py-2 border border-zinc-200 text-zinc-900 placeholder-zinc-400 
        focus:outline-none focus:border-black transition-colors rounded-none ${className}`}
        {...props}
      />
    </div>
  );
});
