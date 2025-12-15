import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  errorMessage?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, errorMessage, disabled, ...props }, ref) => {
    const baseClasses = 'w-full px-4 py-2 bg-gray-900 border rounded transition-all duration-200 text-white placeholder-gray-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
    
    const stateClasses = error
      ? 'border-red-500 focus:border-red-400 focus:ring-2 focus:ring-red-500/20'
      : 'border-gray-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:shadow-lg focus:shadow-cyan-500/10';
    
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={`${baseClasses} ${stateClasses} ${className}`}
          disabled={disabled}
          {...props}
        />
        {error && errorMessage && (
          <p className="mt-1 text-sm text-red-400" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
