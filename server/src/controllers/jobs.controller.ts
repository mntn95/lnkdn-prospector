import { Request, Response } from "express";
import { jobsService } from "../services/jobs.service";
import { JobsQueryParams } from "../types/job.types";

export const getJobs = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Parse query parameters
    const page = req.query.page
      ? parseInt(String(req.query.page), 10)
      : undefined;
    const pageSize = req.query.pageSize
      ? parseInt(String(req.query.pageSize), 10)
      : undefined;
    const search = req.query.search ? String(req.query.search) : undefined;

    // Validate parameters
    if (page !== undefined && (isNaN(page) || page < 1)) {
      res.status(400).json({
        error: "Invalid page parameter. Must be a positive integer.",
      });
      return;
    }

    if (pageSize !== undefined && (isNaN(pageSize) || pageSize < 1)) {
      res.status(400).json({
        error: "Invalid pageSize parameter. Must be a positive integer.",
      });
      return;
    }

    const params: JobsQueryParams = {
      page,
      pageSize,
      search,
    };

    const result = await jobsService.getJobs(params);

    res.status(200).json(result);
  } catch (error) {
    console.error("Error in getJobs controller:", error);
    res.status(500).json({
      error: "Failed to fetch jobs",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

