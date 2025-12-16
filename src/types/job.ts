export interface Job {
  id: string;
  title: string;
  salary?: number;
  description: string;
  postedDate: string; // ISO date string
  tags?: string[];
  url?: string;
}

export interface JobsResponse {
  jobs: Job[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  isLoading?: boolean;
}

export interface JobsQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
}
