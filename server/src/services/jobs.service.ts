import type { Job, JobsResponse, JobsQueryParams } from "../types/job";
import { fetchJobsFromExternalAPI } from "../utils/api-client";

class JobsService {
  private cache: Job[] | null = null;
  private lastFetchTime: number = 0;
  // Cache never expires - data is fetched only once on first load
  // To refresh data, restart the server or call clearCache()
  private readonly CACHE_TTL = Infinity; // Never expire cache

  /**
   * Get all jobs, using cache if available and fresh
   */
  private async getAllJobs(): Promise<Job[]> {
    // Return cached data if it exists (cache never expires with Infinity TTL)
    if (this.cache) {
      return this.cache;
    }

    // Fetch fresh data from external API only if cache is empty (first load)
    try {
      console.log("Fetching jobs from external API (first load only)...");
      this.cache = await fetchJobsFromExternalAPI();
      this.lastFetchTime = Date.now();
      console.log(`Successfully cached ${this.cache.length} jobs`);
      return this.cache;
    } catch (error) {
      // If fetch fails but we have cached data, return it
      if (this.cache) {
        console.warn("Failed to fetch fresh data, using stale cache");
        return this.cache;
      }
      throw error;
    }
  }

  /**
   * Search jobs by query string (case-insensitive)
   */
  private searchJobs(jobs: Job[], searchQuery: string): Job[] {
    if (!searchQuery.trim()) {
      return jobs;
    }

    const query = searchQuery.toLowerCase();
    return jobs.filter((job) => {
      const titleMatch = job.title.toLowerCase().includes(query);
      const descriptionMatch = job.description.toLowerCase().includes(query);
      const tagsMatch = job.tags?.some((tag) =>
        tag.toLowerCase().includes(query)
      );

      return titleMatch || descriptionMatch || tagsMatch;
    });
  }

  /**
   * Get paginated and optionally searched jobs
   */
  async getJobs(params: JobsQueryParams): Promise<JobsResponse> {
    const page = params.page || 1;
    const pageSize = params.pageSize || 9;
    const search = params.search;

    // Get all jobs from cache or API
    let allJobs = await this.getAllJobs();

    // Apply search filter if provided
    if (search) {
      allJobs = this.searchJobs(allJobs, search);
    }

    // Calculate pagination
    const total = allJobs.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const jobs = allJobs.slice(startIndex, endIndex);

    return {
      jobs,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  /**
   * Clear the cache (useful for testing or manual refresh)
   */
  clearCache(): void {
    this.cache = null;
    this.lastFetchTime = 0;
  }
}

export const jobsService = new JobsService();
