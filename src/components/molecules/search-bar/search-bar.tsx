import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '../../atoms/input/input';
import { Button } from '../../atoms/button/button';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  isLoading?: boolean;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onClear,
  isLoading = false,
  placeholder = 'Search jobs, companies, locations...'
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange('');
    if (onClear) {
      onClear();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative flex items-center">
        <Search
          className="absolute left-4 text-cyan-500"
          size={20}
          aria-hidden="true"
        />
        <Input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-12 pr-12"
          aria-label="Search jobs"
          disabled={isLoading}
        />
        {value && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-2 p-1 h-8 w-8"
            aria-label="Clear search"
            type="button"
          >
            <X size={16} />
          </Button>
        )}
      </div>
      {isLoading && (
        <div className="absolute right-12 top-1/2 -translate-y-1/2">
          <div className="animate-spin h-4 w-4 border-2 border-cyan-500 border-t-transparent rounded-full" aria-label="Loading" />
        </div>
      )}
    </div>
  );
};
