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

export interface JobsQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
}


