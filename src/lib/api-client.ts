import type { JobsResponse, JobsQueryParams } from "../types/job";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const apiClient = {
  /**
   * Fetch jobs from backend API
   */
  async getJobs(params: JobsQueryParams = {}): Promise<JobsResponse> {
    const searchParams = new URLSearchParams();

    if (params.page) {
      searchParams.append("page", String(params.page));
    }

    if (params.pageSize) {
      searchParams.append("pageSize", String(params.pageSize));
    }

    if (params.search) {
      searchParams.append("search", params.search);
    }

    const url = `${API_BASE_URL}/api/jobs${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error ||
          errorData.message ||
          `HTTP error! status: ${response.status}`
      );
    }

    return response.json();
  },
};
