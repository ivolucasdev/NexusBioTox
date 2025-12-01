import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
};

const classes = {
  base: 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none transition-colors',
  primary: 'bg-nexus-green text-white hover:bg-nexus-green-600 focus:ring-2 focus:ring-nexus-green-300',
  ghost: 'bg-transparent text-nexus-700 hover:bg-nexus-50',
  outline: 'border border-nexus-gray-300 text-nexus-700 hover:bg-nexus-gray-50'
};

const sizeClasses = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
};

function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonProps) {
  const variantClass = classes[variant] ?? classes.primary;
  const sizeClass = sizeClasses[size] ?? sizeClasses.md;
  return (
    <button className={`${classes.base} ${variantClass} ${sizeClass} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export { Button };
export default Button;
