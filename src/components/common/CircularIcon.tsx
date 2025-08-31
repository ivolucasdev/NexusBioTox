import type { LucideIcon } from 'lucide-react';

interface CircularIconProps {
  icon: LucideIcon;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const CircularIcon: React.FC<CircularIconProps> = ({ 
  icon: Icon, 
  color = 'primary', 
  size = 'md',
  className = '' 
}) => {
  const colorVariants = {
    primary: 'bg-gradient-to-br from-primary-500 to-primary-700 text-white',
    secondary: 'bg-gradient-to-br from-secondary-500 to-secondary-700 text-white',
    accent: 'bg-gradient-to-br from-accent-500 to-accent-700 text-white',
    success: 'bg-gradient-to-br from-green-500 to-green-700 text-white',
    warning: 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white',
    info: 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
  };

  const sizeVariants = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24'
  };

  const iconSizes = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
    xl: 'h-12 w-12'
  };

  return (
    <div className={`
      ${sizeVariants[size]} 
      ${colorVariants[color]} 
      rounded-full 
      flex items-center justify-center 
      shadow-lg 
      hover:scale-110 
      transition-all duration-300 
      group-hover:shadow-xl
      ${className}
    `}>
      <Icon className={`${iconSizes[size]}`} />
    </div>
  );
};

export default CircularIcon;
