import React from 'react';

interface ButtonProps {
  variant?: 'default' | 'outline';
  iconName?: string;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  iconName,
  iconPosition = 'left',
  onClick,
  children,
  className = '',
}) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2';
  
  const variantStyles = {
    default: 'bg-primary text-white hover:bg-primary/90',
    outline: 'border border-primary text-primary hover:bg-primary/10',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
    >
      {iconPosition === 'left' && iconName && <span>{iconName}</span>}
      {children}
      {iconPosition === 'right' && iconName && <span>{iconName}</span>}
    </button>
  );
};

export default Button;
