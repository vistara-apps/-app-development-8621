import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  variant?: 'default' | 'elevated';
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ variant = 'default', className, children }) => {
  const baseClasses = 'rounded-lg border border-gray-200';
  
  const variantClasses = {
    default: 'bg-surface shadow-card',
    elevated: 'bg-surface shadow-overlay glass-card'
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  );
};