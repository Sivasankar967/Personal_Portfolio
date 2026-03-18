import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MorphingBlobProps {
  className?: string;
  color?: string;
  size?: string;
  opacity?: number;
  duration?: string;
}

const MorphingBlob: React.FC<MorphingBlobProps> = ({ 
  className, 
  color = 'bg-fluid-blob-1', 
  size = 'w-96 h-96',
  opacity = 0.4,
  duration = '12s'
}) => {
  return (
    <div 
      className={cn(
        "absolute rounded-full filter blur-[80px] animate-blob-morph",
        color,
        size,
        className
      )}
      style={{ 
        opacity,
        animationDuration: duration 
      }}
    />
  );
};

export default MorphingBlob;
