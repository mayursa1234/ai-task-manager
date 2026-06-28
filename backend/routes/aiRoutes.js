import express from "express";

import {
    predictPriority,
    taskBreakdown,
    generateDailyPlan
} from "../controllers/aiController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/breakdown", protect, taskBreakdown);
router.post("/priority", protect, predictPriority);
router.post("/daily-plan", protect, generateDailyPlan);

export default router;