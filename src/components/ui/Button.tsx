import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus-visible:ring-4';
  
  const variantClasses = {
    primary: 'bg-[var(--nexus-green)] text-white hover:bg-green-700 focus:ring-[var(--nexus-green)]',
    secondary: 'bg-nexus-600 text-white hover:bg-nexus-700 focus:ring-nexus-500',
    outline: 'bg-transparent border-2 border-[var(--nexus-blue)] text-[var(--nexus-blue)] hover:bg-[var(--nexus-blue)] hover:text-white focus:ring-[var(--nexus-blue)]'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm rounded-sm',
    md: 'px-6 py-3 text-base rounded-sm',
    lg: 'px-8 py-3 text-lg rounded-sm'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
