import { Router } from "express";
import { analyze } from "../controllers/analyzeController.js";
import { rateLimit } from "../middleware/rateLimit.js";

const router = Router();

router.post("/analyze", rateLimit, analyze);

export default router;
