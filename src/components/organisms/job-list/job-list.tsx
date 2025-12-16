import React from "react";
import { AlertCircle, Loader2, Search } from "lucide-react";
import type { Job } from "../../../types/job";
import { JobCard } from "../../molecules/job-card/job-card";
import { Heading } from "../../atoms/typography/heading";
import { Text } from "../../atoms/typography/text";
import { Button } from "../../atoms/button/button";

export interface JobListProps {
  jobs: Job[];
  isLoading?: boolean;
  error?: string;
  onRetry?: () => void;
  searchQuery?: string;
}

const SkeletonCard: React.FC = () => (
  <div
    className="bg-gradient-to-br from-gray-900 to-gray-950 border border-cyan-500/10 rounded-lg p-6 animate-pulse"
    aria-hidden="true"
  >
    <div className="h-6 bg-gray-800 rounded w-3/4 mb-3" />
    <div className="h-4 bg-gray-800 rounded w-1/4 mb-4" />
    <div className="space-y-2 mb-4">
      <div className="h-3 bg-gray-800 rounded w-full" />
      <div className="h-3 bg-gray-800 rounded w-5/6" />
      <div className="h-3 bg-gray-800 rounded w-4/6" />
    </div>
    <div className="flex gap-2 mb-4">
      <div className="h-6 bg-gray-800 rounded w-16" />
      <div className="h-6 bg-gray-800 rounded w-20" />
      <div className="h-6 bg-gray-800 rounded w-24" />
    </div>
    <div className="h-3 bg-gray-800 rounded w-32" />
  </div>
);

const EmptyState: React.FC<{ searchQuery?: string }> = ({ searchQuery }) => (
  <div
    className="flex flex-col items-center justify-center py-16 px-4"
    role="status"
  >
    <div className="relative mb-6">
      <Search className="text-cyan-500/30" size={64} aria-hidden="true" />
      <div
        className="absolute inset-0 blur-xl bg-cyan-500/10 animate-pulse"
        aria-hidden="true"
      />
    </div>
    <Heading level={2} className="text-2xl mb-3 text-center">
      No Jobs Found
    </Heading>
    <Text variant="body" className="text-center max-w-md">
      {searchQuery
        ? `No results match "${searchQuery}". Try adjusting your search terms.`
        : "No job listings available at the moment. Check back soon!"}
    </Text>
  </div>
);

const ErrorState: React.FC<{ error: string; onRetry?: () => void }> = ({
  error,
  onRetry,
}) => (
  <div
    className="flex flex-col items-center justify-center py-16 px-4"
    role="alert"
  >
    <div className="relative mb-6">
      <AlertCircle className="text-red-500" size={64} aria-hidden="true" />
      <div
        className="absolute inset-0 blur-xl bg-red-500/20 animate-pulse"
        aria-hidden="true"
      />
    </div>
    <Heading level={2} className="text-2xl mb-3 text-center text-red-400">
      System Error
    </Heading>
    <Text variant="body" className="text-center max-w-md mb-6">
      {error}
    </Text>
    {onRetry && (
      <Button variant="secondary" onClick={onRetry}>
        Retry Connection
      </Button>
    )}
  </div>
);

const LoadingState: React.FC = () => (
  <div
    className="flex flex-col items-center justify-center py-16 px-4"
    role="status"
    aria-live="polite"
  >
    <div className="relative mb-6">
      <Loader2
        className="text-cyan-500 animate-spin"
        size={64}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 blur-xl bg-cyan-500/20 animate-pulse"
        aria-hidden="true"
      />
    </div>
    <Heading level={2} className="text-2xl mb-3 text-center">
      Scanning Database
    </Heading>
    <Text variant="body" className="text-center">
      Retrieving job listings...
    </Text>
    <span className="sr-only">Loading jobs</span>
  </div>
);

export const JobList: React.FC<JobListProps> = ({
  jobs,
  isLoading = false,
  error,
  onRetry,
  searchQuery,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={`skeleton-${index}`} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorState error={error} onRetry={onRetry} />;
  }

  if (jobs.length === 0) {
    return <EmptyState searchQuery={searchQuery} />;
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      role="list"
      aria-label="Job listings"
    >
      {jobs.map((job) => (
        <div key={job.id} role="listitem" className="h-full">
          <JobCard job={job} />
        </div>
      ))}
    </div>
  );
};
