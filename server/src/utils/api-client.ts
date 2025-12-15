import { Job } from "../types/job.types";

const EXTERNAL_API_URL = process.env.EXTERNAL_API_URL;
const EXTERNAL_API_TOKEN = process.env.EXTERNAL_API_TOKEN;
// The external API requires pageSize to be exactly 10 - it cannot be changed
const EXTERNAL_API_PAGE_SIZE = 10;

if (!EXTERNAL_API_URL) {
  throw new Error("EXTERNAL_API_URL environment variable is not set");
}

if (!EXTERNAL_API_TOKEN) {
  throw new Error("EXTERNAL_API_TOKEN environment variable is not set");
}

/**
 * Interface for paginated API response
 * Adjust based on your actual external API response structure
 */
interface PaginatedApiResponse {
  data?: any[];
  items?: any[];
  results?: any[];
  totalPages?: number;
  totalCount?: number;
  total?: number;
  pageNumber?: number;
  pageSize?: number;
  // If the API returns an array directly, it will be handled separately
  [key: string]: any;
}

/**
 * Fetches a single page from the external API
 */
const fetchPage = async (
  baseUrl: string,
  pageNumber: number,
  pageSize: number
): Promise<PaginatedApiResponse> => {
  const url = new URL(baseUrl);
  url.searchParams.set("pageNumber", pageNumber.toString());
  url.searchParams.set("pageSize", pageSize.toString());

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${EXTERNAL_API_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `External API error: ${response.status} ${response.statusText}`
    );
  }

  return response.json() as Promise<PaginatedApiResponse>;
};

/**
 * Extracts items array from API response
 * Handles different response structures
 */
const extractItems = (data: PaginatedApiResponse): any[] => {
  // If response is directly an array
  if (Array.isArray(data)) {
    return data;
  }

  // If response has a data property
  if (data.data && Array.isArray(data.data)) {
    return data.data;
  }

  // If response has an items property
  if (data.items && Array.isArray(data.items)) {
    return data.items;
  }

  // If response has a results property
  if (data.results && Array.isArray(data.results)) {
    return data.results;
  }

  // If response has a jobs property
  if (data.jobs && Array.isArray(data.jobs)) {
    return data.jobs;
  }

  return [];
};

/**
 * Determines total number of pages from API response
 */
const getTotalPages = (
  data: PaginatedApiResponse,
  currentPage: number,
  pageSize: number
): number | null => {
  // If API provides totalPages
  if (data.totalPages !== undefined) {
    return data.totalPages;
  }

  // If API provides totalCount, calculate totalPages
  if (data.totalCount !== undefined) {
    return Math.ceil(data.totalCount / pageSize);
  }

  if (data.total !== undefined) {
    return Math.ceil(data.total / pageSize);
  }

  // If we can't determine, return null (will use sequential fetching)
  return null;
};

/**
 * Transforms external API item to Job interface
 * Maps external API structure to our Job interface
 */
const transformItem = (item: any): Job => {
  // Extract tags from missionSkills array
  const extractTags = (missionSkills: any[]): string[] => {
    if (!missionSkills || !Array.isArray(missionSkills)) {
      return [];
    }
    return missionSkills
      .map((ms) => ms?.skill?.name || ms?.skill?.tag)
      .filter((tag): tag is string => Boolean(tag));
  };

  // Construct URL from lkdnPostId
  const getUrl = (): string | undefined => {
    if (item.lkdnPostId) {
      // Construct LinkedIn post URL from post ID
      return `https://www.linkedin.com/feed/update/urn:li:activity:${item.lkdnPostId}/`;
    }
    return undefined;
  };

  return {
    id: item.id || String(Math.random()),
    title: item.mission?.title || "Untitled Job",
    salary: item.mission?.tjm || undefined,
    description: item.mission?.description || "",
    postedDate:
      item.mission?.startDate || item.date || new Date().toISOString(),
    tags: extractTags(item.mission?.missionSkills),
    url: getUrl(),
  };
};

/**
 * Fetches all pages from the external API sequentially
 * This is safer for APIs with rate limits
 */
const fetchAllPagesSequential = async (
  baseUrl: string,
  pageSize: number
): Promise<Job[]> => {
  const allJobs: Job[] = [];
  let currentPage = 1;
  let hasMorePages = true;
  let totalPages: number | null = null;

  while (hasMorePages) {
    try {
      const pageData = await fetchPage(baseUrl, currentPage, pageSize);
      const items = extractItems(pageData);

      // Transform and add items
      const transformedJobs = items.map(transformItem);
      allJobs.push(...transformedJobs);

      // Determine if there are more pages
      if (totalPages === null) {
        totalPages = getTotalPages(pageData, currentPage, pageSize);
      }

      if (totalPages !== null) {
        hasMorePages = currentPage < totalPages;
      } else {
        // If we can't determine total pages, check if current page has results
        // If page is full, assume there might be more pages
        hasMorePages = items.length === pageSize;
      }

      currentPage++;
    } catch (error) {
      console.error(`Error fetching page ${currentPage}:`, error);
      throw error;
    }
  }

  return allJobs;
};

/**
 * Fetches all pages from the external API in parallel (faster but more aggressive)
 * Use this if your API can handle multiple simultaneous requests
 */
const fetchAllPagesParallel = async (
  baseUrl: string,
  pageSize: number
): Promise<Job[]> => {
  // First, fetch page 1 to determine total pages
  const firstPageData = await fetchPage(baseUrl, 1, pageSize);
  const firstPageItems = extractItems(firstPageData);
  const firstPageJobs = firstPageItems.map(transformItem);

  const totalPages = getTotalPages(firstPageData, 1, pageSize);

  // If we can't determine total pages, fall back to sequential
  if (totalPages === null) {
    console.warn(
      "Could not determine total pages, falling back to sequential fetching"
    );
    return fetchAllPagesSequential(baseUrl, pageSize);
  }

  // If only one page, return early
  if (totalPages === 1) {
    return firstPageJobs;
  }

  // Fetch remaining pages in parallel
  const pagePromises: Promise<Job[]>[] = [];

  for (let page = 2; page <= totalPages; page++) {
    pagePromises.push(
      fetchPage(baseUrl, page, pageSize)
        .then((pageData) => {
          const items = extractItems(pageData);
          return items.map(transformItem);
        })
        .catch((error) => {
          console.error(`Error fetching page ${page}:`, error);
          throw error;
        })
    );
  }

  // Wait for all pages and combine results
  const remainingPages = await Promise.all(pagePromises);
  return [firstPageJobs, ...remainingPages].flat();
};

/**
 * Main function to fetch all jobs from the external API
 * Fetches all pages and returns a combined array of all jobs
 */
export const fetchJobsFromExternalAPI = async (): Promise<Job[]> => {
  try {
    const fetchMode = process.env.EXTERNAL_API_FETCH_MODE || "sequential"; // 'sequential' or 'parallel'

    if (fetchMode === "parallel") {
      return fetchAllPagesParallel(EXTERNAL_API_URL, EXTERNAL_API_PAGE_SIZE);
    }

    // Default to sequential (safer for rate limits)
    return fetchAllPagesSequential(EXTERNAL_API_URL, EXTERNAL_API_PAGE_SIZE);
  } catch (error) {
    console.error("Error fetching jobs from external API:", error);
    throw error;
  }
};
