import React, { useState } from "react";
import { MainLayout } from "../../components/templates/main-layout/main-layout";
import { Header } from "../../components/organisms/header/header";
import { JobList } from "../../components/organisms/job-list/job-list";
import { Pagination } from "../../components/organisms/pagination/pagination";
import { useJobs } from "../../hooks/use-jobs";
import { useDebounce } from "../../hooks/use-debounce";

const JOBS_PER_PAGE = 9;

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce search query to avoid excessive API calls
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Fetch jobs from API
  const { data, isLoading, error, refetch } = useJobs({
    page: currentPage,
    pageSize: JOBS_PER_PAGE,
    search: debouncedSearch || undefined,
  });

  // Reset to page 1 when search query changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Extract error message
  const errorMessage =
    error instanceof Error ? error.message : error ? String(error) : undefined;

  return (
    <MainLayout>
      <Header
        searchValue={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchClear={handleSearchClear}
        isSearchLoading={isLoading}
        totalJobs={data?.total || 0}
      />

      <main className="container mx-auto px-4 py-8">
        <JobList
          jobs={data?.jobs || []}
          isLoading={isLoading}
          error={errorMessage}
          onRetry={() => refetch()}
          searchQuery={debouncedSearch}
        />

        {data && data.totalPages > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            LNKDN-PROSPECTOR v1.0 | Advanced Job Intelligence System
          </p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <div
              className="h-1 w-1 bg-green-400 rounded-full animate-pulse"
              aria-hidden="true"
            />
            <p className="text-xs text-cyan-500/70">System Online</p>
          </div>
        </div>
      </footer>
    </MainLayout>
  );
};
