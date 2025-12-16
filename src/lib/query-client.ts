import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity, // Never consider data stale - prevents automatic refetching
      gcTime: 1000 * 60 * 60 * 24, // 24 hours (formerly cacheTime) - keep data in cache for a long time
      retry: 1,
      refetchOnWindowFocus: false, // Don't refetch on window focus
      refetchOnMount: false, // Don't refetch when component mounts
      refetchOnReconnect: false, // Don't refetch on network reconnect
    },
  },
});
