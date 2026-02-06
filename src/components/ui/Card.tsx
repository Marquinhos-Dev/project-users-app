import React from 'react';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-white border border-zinc-200 p-6 rounded-none ${className}`} {...props}>
      {children}
    </div>
  );
};
