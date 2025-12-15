import React from 'react';
import { Cpu } from 'lucide-react';
import { Heading } from '../../atoms/typography/heading';
import { Text } from '../../atoms/typography/text';
import { SearchBar } from '../../molecules/search-bar/search-bar';

export interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchClear?: () => void;
  isSearchLoading?: boolean;
  totalJobs?: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchValue,
  onSearchChange,
  onSearchClear,
  isSearchLoading,
  totalJobs
}) => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5">
      <div className="container mx-auto px-4 py-6">
        {/* Logo and Title */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Cpu className="text-cyan-500 animate-pulse" size={32} aria-hidden="true" />
              <div className="absolute inset-0 blur-md bg-cyan-500/30 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <Heading level={1} gradient className="text-2xl sm:text-3xl tracking-tight">
                LNKDN-PROSPECTOR
              </Heading>
              <Text variant="caption" className="text-cyan-500/70">
                Advanced Job Intelligence System
              </Text>
            </div>
          </div>

          {/* Stats */}
          {totalJobs !== undefined && (
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
              <Text variant="small" className="text-cyan-400">
                <span className="sr-only">Total jobs:</span>
                {totalJobs.toLocaleString()} Active
              </Text>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="flex justify-center">
          <SearchBar
            value={searchValue}
            onChange={onSearchChange}
            onClear={onSearchClear}
            isLoading={isSearchLoading}
          />
        </div>

        {/* Stats - Mobile */}
        {totalJobs !== undefined && (
          <div className="sm:hidden flex justify-center mt-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
              <Text variant="small" className="text-cyan-400">
                <span className="sr-only">Total jobs:</span>
                {totalJobs.toLocaleString()} Active
              </Text>
            </div>
          </div>
        )}
      </div>

      {/* Decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" aria-hidden="true" />
    </header>
  );
};
