import React from 'react';

export interface TextProps {
  variant?: 'body' | 'caption' | 'small' | 'muted';
  children: React.ReactNode;
  className?: string;
  as?: 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  children,
  className = '',
  as: Component = 'p'
}) => {
  const variantClasses = {
    body: 'text-gray-200',
    caption: 'text-sm text-gray-400',
    small: 'text-xs text-gray-400',
    muted: 'text-gray-500'
  };
  
  return (
    <Component className={`${variantClasses[variant]} ${className}`}>
      {children}
    </Component>
  );
};
