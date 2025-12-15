import React from 'react';

export interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  className = '',
  gradient = false
}) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  
  const baseClasses = gradient
    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'
    : 'text-white';
  
  return (
    <Tag className={`${baseClasses} ${className}`}>
      {children}
    </Tag>
  );
};
