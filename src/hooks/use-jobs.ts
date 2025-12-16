import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../lib/api-client";
import type { JobsQueryParams } from "../types/job";

export const useJobs = (params: JobsQueryParams = {}) => {
  const { page = 1, pageSize = 10, search } = params;

  return useQuery({
    queryKey: ["jobs", page, pageSize, search],
    queryFn: () => apiClient.getJobs({ page, pageSize, search }),
    staleTime: Infinity, // Never consider data stale - prevents automatic refetching
    refetchOnMount: false, // Don't refetch when component mounts
    refetchOnReconnect: false, // Don't refetch on network reconnect
  });
};
