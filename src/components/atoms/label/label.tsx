import React from 'react';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  required?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  children,
  required,
  className = '',
  ...props
}) => {
  return (
    <label
      className={`block text-sm text-gray-300 mb-1 ${className}`}
      {...props}
    >
      {children}
      {required && <span className="text-cyan-500 ml-1" aria-label="required">*</span>}
    </label>
  );
};
