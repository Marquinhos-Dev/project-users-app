import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-4 py-2 transition-all duration-200 text-sm focus:outline-none disabled:opacity-50 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-black text-white hover:bg-zinc-800 border border-transparent rounded-none",
    outline: "bg-transparent text-zinc-900 border border-zinc-200 hover:border-black rounded-none"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props} 
    />
  );
};
