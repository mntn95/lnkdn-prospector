import { Router } from "express";
import { getJobs } from "../controllers/jobs.controller";

const router: Router = Router();

router.get("/", getJobs);

export default router;

