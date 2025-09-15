import React from 'react';
import { cn } from '../../utils/cn';

interface ProgressBarProps {
  progress: number;
  className?: string;
  variant?: 'linear';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  progress, 
  className, 
  variant = 'linear' 
}) => {
  return (
    <div className={cn('w-full bg-gray-200 rounded-full h-2', className)}>
      <div 
        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
        style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
      />
    </div>
  );
};